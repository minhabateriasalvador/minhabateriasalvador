import fs from 'node:fs';
import path from 'node:path';

const SITE_TS_PATH = path.resolve(process.cwd(), 'app/site.ts');

const {
  GMB_CLIENT_ID,
  GMB_CLIENT_SECRET,
  GMB_REFRESH_TOKEN,
  GMB_ACCOUNT_ID,
  GMB_LOCATION_ID,
} = process.env;

function requireEnv(name, value) {
  if (!value || !value.trim()) {
    throw new Error(`Variável de ambiente obrigatória ausente: ${name}`);
  }
  return value.trim();
}

async function getAccessToken() {
  const clientId = requireEnv('GMB_CLIENT_ID', GMB_CLIENT_ID);
  const clientSecret = requireEnv('GMB_CLIENT_SECRET', GMB_CLIENT_SECRET);
  const refreshToken = requireEnv('GMB_REFRESH_TOKEN', GMB_REFRESH_TOKEN);

  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: clientId,
      client_secret: clientSecret,
      refresh_token: refreshToken,
      grant_type: 'refresh_token',
    }),
  });

  const data = await res.json();
  if (!res.ok || !data.access_token) {
    throw new Error(`Falha ao gerar access_token OAuth (${res.status}): ${JSON.stringify(data)}`);
  }
  return data.access_token;
}

async function resolveAccountAndLocation(accessToken) {
  let accountId = GMB_ACCOUNT_ID?.trim().replace(/^accounts\//, '');
  let locationId = GMB_LOCATION_ID?.trim().replace(/^locations\//, '');

  if (!accountId) {
    const accRes = await fetch('https://mybusinessaccountmanagement.googleapis.com/v1/accounts', {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    const accData = await accRes.json();
    if (!accRes.ok || !accData.accounts?.length) {
      throw new Error(`Não foi possível listar contas GMB (${accRes.status}): ${JSON.stringify(accData)}`);
    }
    accountId = accData.accounts[0].name.replace(/^accounts\//, '');
    console.log(`Conta GMB detectada automaticamente: ${accountId}`);
  }

  if (!locationId) {
    const locRes = await fetch(
      `https://mybusinessbusinessinformation.googleapis.com/v1/accounts/${accountId}/locations?readMask=name,title&pageSize=20`,
      { headers: { Authorization: `Bearer ${accessToken}` } }
    );
    const locData = await locRes.json();
    if (!locRes.ok || !locData.locations?.length) {
      throw new Error(`Não foi possível listar locais GMB (${locRes.status}): ${JSON.stringify(locData)}`);
    }
    const preferred =
      locData.locations.find((loc) => /minha\s*bateria/i.test(loc.title || '')) ||
      locData.locations[0];
    locationId = preferred.name.replace(/^locations\//, '');
    console.log(`Local GMB detectado automaticamente: ${locationId} (${preferred.title || 'sem título'})`);
  }

  return { accountId, locationId };
}

async function fetchReviewsSummary(accessToken, accountId, locationId) {
  const url = `https://mybusiness.googleapis.com/v4/accounts/${accountId}/locations/${locationId}/reviews?pageSize=1`;
  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(`Falha ao consultar avaliações GMB (${res.status}): ${JSON.stringify(data)}`);
  }

  const totalReviewCount = Number(data.totalReviewCount);
  const averageRating = Number(data.averageRating);

  if (!Number.isInteger(totalReviewCount) || totalReviewCount <= 0) {
    throw new Error(`totalReviewCount inválido retornado pela API: ${data.totalReviewCount}`);
  }
  if (!Number.isFinite(averageRating) || averageRating < 1 || averageRating > 5) {
    throw new Error(`averageRating inválido retornado pela API: ${data.averageRating}`);
  }

  return {
    reviewsCount: totalReviewCount,
    ratingValue: averageRating.toFixed(1),
  };
}

function updateSiteFile({ reviewsCount, ratingValue }) {
  const original = fs.readFileSync(SITE_TS_PATH, 'utf8');

  const countMatch = original.match(/reviewsCount:\s*(\d+)/);
  const ratingMatch = original.match(/ratingValue:\s*'([^']+)'/);
  if (!countMatch || !ratingMatch) {
    throw new Error('Não foi possível localizar reviewsCount ou ratingValue em app/site.ts');
  }

  const currentCount = Number(countMatch[1]);
  const currentRating = ratingMatch[1];

  console.log(`Atual em app/site.ts: ${currentRating} (${currentCount} avaliações)`);
  console.log(`Retornado pelo GMB:   ${ratingValue} (${reviewsCount} avaliações)`);

  if (currentCount === reviewsCount && currentRating === ratingValue) {
    console.log('Nenhuma alteração necessária.');
    return false;
  }

  const updated = original
    .replace(/reviewsCount:\s*\d+/, `reviewsCount: ${reviewsCount}`)
    .replace(/ratingValue:\s*'[^']+'/, `ratingValue: '${ratingValue}'`);

  fs.writeFileSync(SITE_TS_PATH, updated, 'utf8');
  console.log(`app/site.ts atualizado com sucesso: ${ratingValue} (${reviewsCount} avaliações).`);
  return true;
}

async function main() {
  const accessToken = await getAccessToken();
  const { accountId, locationId } = await resolveAccountAndLocation(accessToken);
  const summary = await fetchReviewsSummary(accessToken, accountId, locationId);
  updateSiteFile(summary);
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
