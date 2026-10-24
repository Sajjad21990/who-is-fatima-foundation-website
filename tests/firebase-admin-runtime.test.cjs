/* eslint-disable @typescript-eslint/no-require-imports -- This test must exercise the CommonJS loader. */
const assert = require('node:assert/strict');
const { generateKeyPairSync, sign, verify } = require('node:crypto');
const { createRequire } = require('node:module');
const { test } = require('node:test');

// Reproduce the serverless loader that cannot synchronously require ESM.
// A normal local Node process supports require(ESM) and masks this crash.
test('Firebase Admin auth loads without require(ESM) support', () => {
    assert.equal(process.features.require_module, false);
    assert.equal(typeof require('firebase-admin/auth').getAuth, 'function');
});

for (const { type, options, alg } of [
    { type: 'rsa', options: { modulusLength: 2048 }, alg: 'RS256' },
    { type: 'ec', options: { namedCurve: 'P-256' }, alg: 'ES256' },
]) {
    test(`Firebase Admin's JWKS dependency resolves valid ${alg} signing keys`, async () => {
        const adminRequire = createRequire(require.resolve('firebase-admin'));
        const jwksClient = adminRequire('jwks-rsa');
        const { publicKey, privateKey } = generateKeyPairSync(type, options);
        const kid = `runtime-check-${alg}`;
        const jwk = { ...publicKey.export({ format: 'jwk' }), kid, alg, use: 'sig' };
        const client = jwksClient({
            jwksUri: 'https://example.invalid/jwks',
            cache: false,
            getKeysInterceptor: async () => [jwk],
        });
        const key = await client.getSigningKey(kid);
        const message = Buffer.from('Firebase Admin runtime compatibility check');
        const signature = sign('sha256', message, privateKey);
        assert.equal(verify('sha256', message, key.getPublicKey(), signature), true);
        assert.equal(verify('sha256', Buffer.from('tampered message'), key.getPublicKey(), signature), false);
    });
}
