# Post-Deployment Checklist

Things to verify after your app is live.

## Immediate Checks

- [ ] **App loads** - Visit your domain, verify homepage loads
- [ ] **HTTPS works** - Check SSL certificate is active
- [ ] **Environment variables** - Verify all integrations work
- [ ] **Database connection** - Test database operations (if applicable)
- [ ] **Authentication** - Test login/register flows
- [ ] **API routes** - Test any API endpoints

## Integration Checks

- [ ] **Supabase** - Auth and database working
- [ ] **Stripe** - Payment flows (test mode)
- [ ] **Resend** - Email sending works
- [ ] **PostHog** - Analytics tracking events

## Performance

- [ ] **Page load speed** - Use Lighthouse
- [ ] **Image optimization** - Verify images load correctly
- [ ] **API response times** - Check API performance
- [ ] **Error rates** - Monitor for errors

## Security

- [ ] **Security headers** - Verify headers are set
- [ ] **HTTPS enforced** - No HTTP access
- [ ] **Secrets not exposed** - Check client-side code
- [ ] **Rate limiting** - Test rate limits work

## Monitoring

- [ ] **Error tracking** - Set up error monitoring
- [ ] **Analytics** - Verify tracking works
- [ ] **Uptime monitoring** - Set up uptime checks
- [ ] **Logs** - Check application logs

## Documentation

- [ ] **Update README** - Add deployment info
- [ ] **Document env vars** - List required variables
- [ ] **Add deployment docs** - For team members

## Next Steps

1. Set up CI/CD for automatic deployments
2. Configure staging environment
3. Set up backup procedures
4. Plan for scaling

## Common Issues

**App not loading?**
- Check deployment logs
- Verify environment variables
- Check domain DNS

**Integrations failing?**
- Verify API keys are correct
- Check environment variables
- Review integration logs

**Performance issues?**
- Check build optimization
- Review bundle size
- Optimize images and assets

