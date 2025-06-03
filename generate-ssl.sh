#!/bin/bash

# Generate self-signed SSL certificates for OpenHands self-hosted deployment
# This script creates SSL certificates for development/testing purposes

set -e

DOMAIN=${1:-"z-scripts.zikrainfotech.com"}
SSL_DIR="./ssl"

echo "🔐 Generating SSL certificates for domain: $DOMAIN"

# Create SSL directory
mkdir -p "$SSL_DIR"

# Generate private key
openssl genrsa -out "$SSL_DIR/key.pem" 2048

# Generate certificate signing request
openssl req -new -key "$SSL_DIR/key.pem" -out "$SSL_DIR/cert.csr" -subj "/C=US/ST=State/L=City/O=Organization/CN=$DOMAIN"

# Generate self-signed certificate
openssl x509 -req -in "$SSL_DIR/cert.csr" -signkey "$SSL_DIR/key.pem" -out "$SSL_DIR/cert.pem" -days 365 -extensions v3_req -extfile <(
cat <<EOF
[v3_req]
keyUsage = keyEncipherment, dataEncipherment
extendedKeyUsage = serverAuth
subjectAltName = @alt_names

[alt_names]
DNS.1 = $DOMAIN
DNS.2 = localhost
DNS.3 = *.${DOMAIN}
IP.1 = 127.0.0.1
EOF
)

# Clean up CSR file
rm "$SSL_DIR/cert.csr"

# Set proper permissions
chmod 600 "$SSL_DIR/key.pem"
chmod 644 "$SSL_DIR/cert.pem"

echo "✅ SSL certificates generated successfully!"
echo "📁 Certificates location: $SSL_DIR/"
echo "🔑 Private key: $SSL_DIR/key.pem"
echo "📜 Certificate: $SSL_DIR/cert.pem"
echo
echo "⚠️  Note: These are self-signed certificates for development."
echo "   For production, use certificates from a trusted CA."
echo
echo "🚀 You can now run: docker-compose up -d"