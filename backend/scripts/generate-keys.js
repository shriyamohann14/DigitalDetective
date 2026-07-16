const { generateKeyPairSync } = require("crypto");
const { writeFileSync } = require("fs");

const { publicKey, privateKey } = generateKeyPairSync("rsa", {
  modulusLength: 2048,
  publicKeyEncoding: {
    type: "spki",
    format: "pem",
  },
  privateKeyEncoding: {
    type: "pkcs8",
    format: "pem",
  },
});

writeFileSync("private.pem", privateKey);
writeFileSync("public.pem", publicKey);

console.log("RSA key pair generated successfully.");
console.log("private.pem");
console.log("public.pem");