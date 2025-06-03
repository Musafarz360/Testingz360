# Self-Hosted OpenHands Setup Guide

This repository has been configured for self-hosted deployment with full VS Code integration and custom domain support.

## Quick Start

1. **Clone and Deploy**:
   ```bash
   git clone https://github.com/ahmed-z0/OpenHands.git
   cd OpenHands
   docker-compose up -d
   ```

2. **Access your deployment**:
   - Main application: `https://your-domain.com`
   - VS Code: `https://your-domain.com/vscode/`
   - Runtime apps: `https://your-domain.com/proxy/`

## Configuration Files

### 1. Docker Compose (`docker-compose.yml`)
- **VS Code Port**: 41234 (mapped and exposed)
- **Runtime Ports**: 12000-12010 (for served applications)
- **Nginx Reverse Proxy**: Handles routing and SSL termination
- **Environment Variables**: Pre-configured for self-hosted deployment

### 2. OpenHands Config (`config.toml`)
- **VS Code Integration**: `sandbox.vscode_port = 41234`
- **Plugin Initialization**: `initialize_plugins = true`
- **Runtime Configuration**: Optimized for self-hosted deployment
- **Security Settings**: Configured for production use

### 3. Nginx Configuration (`nginx.conf`)
- **VS Code Proxy**: `/vscode/` → `http://openhands:41234/`
- **Runtime Apps Proxy**: `/proxy/` → Dynamic port routing
- **SSL Support**: Ready for custom certificates
- **WebSocket Support**: Enabled for real-time features

### 4. SSL Certificate Generation (`generate-ssl.sh`)
- **Self-Signed Certificates**: For development/testing
- **Custom Domain Support**: Replace with your domain
- **Production Ready**: Modify for Let's Encrypt or custom CA

## Frontend Enhancements

### VS Code Integration
- **VS Code Tab**: Full VS Code interface in browser tab
- **URL Transformation**: Automatic localhost → custom domain mapping
- **Error Handling**: Graceful fallbacks for connection issues
- **Custom Domain Support**: Works with any domain configuration

### Features Added
- **VS Code Tab Navigation**: Integrated into main interface
- **URL Helper**: Transforms backend URLs for frontend consumption
- **Internationalization**: Multi-language support for VS Code features
- **Error States**: User-friendly error messages and loading states

## Deployment Steps

### 1. Domain Configuration
Update your domain in these files:
- `generate-ssl.sh`: Replace `your-domain.com` with your actual domain
- `nginx.conf`: Update server_name if needed
- DNS: Point your domain to your server IP

### 2. SSL Certificates
For development:
```bash
chmod +x generate-ssl.sh
./generate-ssl.sh
```

For production with Let's Encrypt:
```bash
# Install certbot
sudo apt-get install certbot python3-certbot-nginx

# Generate certificates
sudo certbot --nginx -d your-domain.com

# Update nginx.conf to use Let's Encrypt certificates
```

### 3. Start Services
```bash
# Build and start all services
docker-compose up -d

# Check logs
docker-compose logs -f

# Verify VS Code is running
curl -I http://localhost:41234
```

### 4. Verify Deployment
- **Main App**: Check `https://your-domain.com`
- **VS Code**: Check `https://your-domain.com/vscode/`
- **API Health**: Check `https://your-domain.com/api/health`

## Troubleshooting

### VS Code Tab Issues
1. **Blank Tab**: Check if VS Code service is running
   ```bash
   docker-compose logs openhands
   ```

2. **"Waiting for Runtime"**: Ensure agent is started and runtime is active

3. **Connection Errors**: Verify nginx proxy configuration
   ```bash
   docker-compose logs nginx
   ```

### Common Issues

#### Port Conflicts
If port 41234 is in use:
1. Update `docker-compose.yml` ports section
2. Update `config.toml` vscode_port setting
3. Update `nginx.conf` proxy_pass URL

#### SSL Certificate Issues
```bash
# Check certificate validity
openssl x509 -in ssl/server.crt -text -noout

# Regenerate if needed
./generate-ssl.sh
docker-compose restart nginx
```

#### Permission Issues
```bash
# Fix file permissions
chmod +x generate-ssl.sh
sudo chown -R $USER:$USER ssl/
```

## Environment Variables

Key environment variables in `docker-compose.yml`:

```yaml
environment:
  - SANDBOX_VSCODE_PORT=41234
  - SANDBOX_INITIALIZE_PLUGINS=true
  - SANDBOX_RUNTIME_CONTAINER_IMAGE=nikolaik/python-nodejs:python3.12-nodejs22
  - SANDBOX_USER_ID=1000
  - SANDBOX_TIMEOUT=120
```

## Network Configuration

The setup uses a custom Docker network (`openhands-network`) for:
- **Service Communication**: Internal service-to-service communication
- **Port Isolation**: Controlled external access through nginx
- **Security**: Services not directly exposed to host network

## Monitoring and Logs

### View Logs
```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f openhands
docker-compose logs -f nginx

# VS Code specific logs
docker-compose exec openhands tail -f /tmp/vscode-server.log
```

### Health Checks
```bash
# Check service status
docker-compose ps

# Test VS Code endpoint
curl -I http://localhost:41234

# Test main application
curl -I https://your-domain.com/api/health
```

## Customization

### Adding Custom Plugins
1. Update `config.toml` with plugin configurations
2. Mount plugin directories in `docker-compose.yml`
3. Restart services

### Custom Nginx Configuration
1. Modify `nginx.conf` for additional routes
2. Add SSL certificates for additional domains
3. Restart nginx service

### Environment-Specific Settings
Create environment-specific config files:
- `config.production.toml`
- `config.development.toml`
- Update docker-compose to use appropriate config

## Security Considerations

1. **SSL/TLS**: Always use HTTPS in production
2. **Firewall**: Restrict access to necessary ports only
3. **Updates**: Regularly update Docker images
4. **Secrets**: Use Docker secrets for sensitive data
5. **Access Control**: Implement authentication if needed

## Performance Optimization

1. **Resource Limits**: Set appropriate CPU/memory limits in docker-compose
2. **Caching**: Configure nginx caching for static assets
3. **Compression**: Enable gzip compression in nginx
4. **Monitoring**: Set up monitoring for resource usage

## Support

For issues specific to this self-hosted setup:
1. Check logs first: `docker-compose logs -f`
2. Verify configuration files match your environment
3. Ensure all ports are available and not blocked by firewall
4. Test individual components (nginx, openhands, vs code) separately

For OpenHands-specific issues, refer to the main project documentation.