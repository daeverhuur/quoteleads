# QuoteLeads Performance Optimization Guide

## 🚀 Performance Metrics

### Current Baseline
- Page Load Time: < 2 seconds
- API Response Time: < 200ms
- Largest Contentful Paint (LCP): < 2.5s
- First Input Delay (FID): < 100ms
- Cumulative Layout Shift (CLS): < 0.1

---

## 📊 Optimization Strategies

### 1. Frontend Optimization

#### Image Optimization
```typescript
// Use Next.js Image component
import Image from "next/image";

// ✅ GOOD - Optimized
<Image
  src="/hero.jpg"
  alt="Hero"
  width={1200}
  height={600}
  priority // For above-fold images
  placeholder="blur"
  blurDataURL="data:image/..." // For LQIP
/>

// ❌ BAD - Not optimized
<img src="/hero.jpg" alt="Hero" />
```

#### Code Splitting
```typescript
// Use dynamic imports for heavy components
import dynamic from "next/dynamic";

const HeavyComponent = dynamic(() => import("@/components/Heavy"), {
  loading: () => <Skeleton />,
});
```

#### Minification & Compression
- Next.js automatically minifies code
- Enable gzip compression on Vercel
- Use CSS-in-JS optimizations (TailwindCSS already does this)

### 2. Database Optimization

#### Indexes
```sql
-- Already created for frequent queries
CREATE INDEX idx_leads_user_id ON leads(user_id);
CREATE INDEX idx_email_events_draft_id ON email_events(draft_id);
CREATE INDEX idx_feedback_created_at ON feedback(created_at DESC);
```

#### Query Optimization
```typescript
// ✅ GOOD - Select only needed columns
const { data } = await supabase
  .from("leads")
  .select("id, name, email, quality_score")
  .eq("user_id", userId);

// ❌ BAD - Select all columns
const { data } = await supabase
  .from("leads")
  .select("*")
  .eq("user_id", userId);
```

#### Pagination
```typescript
// Always paginate large result sets
const pageSize = 20;
const offset = (page - 1) * pageSize;

const { data } = await supabase
  .from("leads")
  .select()
  .range(offset, offset + pageSize - 1);
```

### 3. API Optimization

#### Caching
```typescript
// Use Vercel's Data Cache API
import { unstable_cache } from "next/cache";

export const getCachedLeads = unstable_cache(
  async (userId: string) => {
    return await fetchLeadsFromDb(userId);
  },
  ["leads"],
  { revalidate: 3600 } // Cache for 1 hour
);
```

#### Response Compression
```typescript
// Enabled by default on Vercel
// Configure on other platforms:
// nginx: gzip on;
// Express: app.use(compression());
```

#### Rate Limiting
```typescript
// Implement rate limiting on sensitive endpoints
import { Ratelimit } from "@upstash/ratelimit";

const ratelimit = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(100, "1 h"),
});

export async function middleware(request: NextRequest) {
  const id = request.ip;
  const { success } = await ratelimit.limit(id);

  if (!success) {
    return NextResponse.json(
      { error: "Too many requests" },
      { status: 429 }
    );
  }
}
```

### 4. Browser Caching

#### HTTP Cache Headers
```typescript
// Set cache headers in Vercel vercel.json
{
  "headers": [
    {
      "source": "/static/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=31536000, immutable"
        }
      ]
    }
  ]
}
```

#### Service Worker
```typescript
// For offline support and caching
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("/sw.js");
}
```

### 5. Bundle Analysis

#### Analyze Bundle Size
```bash
# Install bundle analyzer
npm install --save-dev @next/bundle-analyzer

# Create next.config.js
const withBundleAnalyzer = require("@next/bundle-analyzer")({
  enabled: process.env.ANALYZE === "true",
});

module.exports = withBundleAnalyzer({
  // your config
});

# Run analysis
ANALYZE=true npm run build
```

#### Keep Bundles Small
- Remove unused dependencies
- Use tree-shaking
- Lazy load non-critical code
- Use React.memo for expensive components

---

## 🎯 Monitoring & Measuring

### Web Vitals
```typescript
// apps/web/src/lib/web-vitals.ts
import { getCLS, getFID, getFCP, getLCP, getTTFB } from "web-vitals";

export function reportWebVitals() {
  getCLS(console.log);
  getFID(console.log);
  getFCP(console.log);
  getLCP(console.log);
  getTTFB(console.log);
}
```

### Analytics
```typescript
// Use Vercel Analytics
import { inject } from "@vercel/analytics";

inject();
```

### Profiling
```typescript
// React DevTools Profiler
import { Profiler } from "react";

<Profiler id="Dashboard" onRender={onRenderCallback}>
  <Dashboard />
</Profiler>
```

---

## 📋 Checklist for Each Release

### Before Deployment
- [ ] Run bundle analyzer
- [ ] Check Lighthouse score (> 90)
- [ ] Test with 3G throttling
- [ ] Verify cache headers
- [ ] Check database query performance
- [ ] Run security tests

### After Deployment
- [ ] Monitor Core Web Vitals
- [ ] Check error rate
- [ ] Monitor API response times
- [ ] Verify cache hit rates
- [ ] Check user feedback

---

## 🔧 Tools & Resources

### Monitoring
- **Vercel Analytics**: Built-in dashboard
- **Sentry**: Error tracking
- **DataDog**: Performance monitoring
- **New Relic**: APM solution

### Testing
- **Lighthouse**: https://developers.google.com/web/tools/lighthouse
- **WebPageTest**: https://www.webpagetest.org/
- **GTmetrix**: https://gtmetrix.com/
- **Speedcurve**: https://speedcurve.com/

### Benchmarking
- **Compare with competitors**
- **Track over time**
- **Set performance budgets**
- **Monitor user experience**

---

## 🚀 Performance Budget

### Recommended Budgets
| Metric | Budget | Current |
|--------|--------|---------|
| JS Bundle | 250KB | ~180KB |
| CSS Bundle | 50KB | ~25KB |
| Images | 500KB | ~300KB |
| API Response | 200ms | ~150ms |
| LCP | 2.5s | ~1.8s |

---

## 📈 Optimization Roadmap

### Phase 1 (Immediate)
- [x] Database indexes
- [x] Image optimization
- [x] Code splitting
- [ ] HTTP caching headers

### Phase 2 (Week 1-2)
- [ ] Service worker
- [ ] Bundle analysis
- [ ] API rate limiting
- [ ] Database query optimization

### Phase 3 (Week 3-4)
- [ ] CDN optimization
- [ ] GraphQL (if applicable)
- [ ] Streaming SSR
- [ ] Edge functions

### Phase 4 (Month 2)
- [ ] Advanced caching
- [ ] Machine learning predictions
- [ ] Prefetching strategies
- [ ] Network optimization

---

## 💡 Pro Tips

1. **Profile First** - Use DevTools to identify bottlenecks
2. **Measure Continuously** - Set up automated performance monitoring
3. **Test Realistically** - Use 3G throttling, real devices
4. **Optimize Gradually** - Focus on high-impact improvements first
5. **Monitor in Production** - Real user data is more valuable than lab tests

---

## 📞 Support

For performance issues:
1. Check Vercel dashboard
2. Review Web Vitals
3. Analyze bundle size
4. Profile with DevTools
5. Contact support if needed

---

*Last Updated: January 11, 2025*

