# QuoteLeads API Documentation

## 📚 API Reference

**Base URL**: `https://quoteleads.vercel.app/api`  
**Authentication**: JWT token (Bearer token in Authorization header)  
**Content-Type**: `application/json`

---

## 🔑 Authentication

All authenticated endpoints require a Bearer token in the `Authorization` header:

```bash
curl -X GET https://quoteleads.vercel.app/api/leads \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

---

## 📋 Endpoints

### Lead Discovery

#### Discover New Leads
```
POST /leads/discover
```

Discover new leads using AI-powered matching.

**Request**:
```json
{
  "criteria": {
    "industry": "Event Rental",
    "minEmployees": 10,
    "maxEmployees": 1000,
    "region": "EU"
  },
  "limit": 20
}
```

**Response**:
```json
{
  "leads": [
    {
      "id": "lead_123",
      "company_name": "Event Co",
      "contact_name": "John Doe",
      "email": "john@eventco.com",
      "phone": "+1234567890",
      "quality_score": 85,
      "source": "discovery"
    }
  ],
  "total": 45
}
```

**Status Codes**:
- `200` - Success
- `400` - Invalid criteria
- `401` - Unauthorized
- `429` - Rate limited

---

#### Get All Leads
```
GET /leads?page=1&limit=20&sort=quality_score
```

Get leads for the authenticated user.

**Query Parameters**:
| Parameter | Type | Description |
|-----------|------|-------------|
| page | number | Page number (1-indexed) |
| limit | number | Results per page (max 100) |
| sort | string | Sort field (quality_score, created_at, name) |
| source | string | Filter by source (rentman, discovery, manual) |

**Response**:
```json
{
  "leads": [...],
  "page": 1,
  "total": 250,
  "hasMore": true
}
```

---

#### Get Lead Detail
```
GET /leads/:leadId
```

Get detailed information about a specific lead.

**Response**:
```json
{
  "id": "lead_123",
  "company_name": "Event Co",
  "contact_name": "John Doe",
  "email": "john@eventco.com",
  "phone": "+1234567890",
  "address": "123 Main St",
  "city": "London",
  "country": "UK",
  "website": "https://eventco.com",
  "quality_score": 85,
  "source": "rentman",
  "status": "new",
  "lastEmailed": null,
  "createdAt": "2025-01-11T10:30:00Z"
}
```

---

### Email Drafts

#### Generate Draft
```
POST /drafts/generate
```

Generate an AI-powered email draft for a lead.

**Request**:
```json
{
  "lead_id": "lead_123",
  "tone": "professional",
  "length": "short"
}
```

**Response**:
```json
{
  "draft_id": "draft_456",
  "subject": "Partnership Opportunity for Event Co",
  "body": "Hi John,\n\nI came across Event Co and saw...",
  "confidence_score": 0.92,
  "variations": 2,
  "created_at": "2025-01-11T10:35:00Z"
}
```

---

#### Update Draft
```
PATCH /drafts/:draftId
```

Update an email draft before approval.

**Request**:
```json
{
  "subject": "Updated subject",
  "body": "Updated body text"
}
```

---

#### Approve Draft
```
POST /drafts/:draftId/approve
```

Approve a draft for sending.

**Response**:
```json
{
  "draft_id": "draft_456",
  "status": "approved",
  "approved_at": "2025-01-11T10:40:00Z"
}
```

---

#### Reject Draft
```
POST /drafts/:draftId/reject
```

Reject a draft and optionally request a new one.

**Request**:
```json
{
  "reason": "Tone not professional enough",
  "generateNew": true
}
```

---

### Email Sending

#### Send Email
```
POST /drafts/:draftId/send
```

Send an approved email.

**Response**:
```json
{
  "success": true,
  "message_id": "msg_789",
  "sent_at": "2025-01-11T10:45:00Z"
}
```

**Status Codes**:
- `200` - Email queued for sending
- `400` - Draft not approved
- `429` - Daily limit reached

---

#### Get Draft Stats
```
GET /drafts/:draftId/stats
```

Get engagement statistics for a sent draft.

**Response**:
```json
{
  "sent": 1,
  "delivered": 1,
  "opened": 0,
  "clicked": 0,
  "replied": 0,
  "bounced": 0,
  "stats": {
    "open_rate": "0%",
    "click_rate": "0%"
  },
  "events": [
    {
      "type": "sent",
      "timestamp": "2025-01-11T10:45:00Z"
    }
  ]
}
```

---

### Plan & Usage

#### Check Limit
```
POST /plan/check-limit
```

Check if user has reached a limit.

**Request**:
```json
{
  "limitType": "maxEmailsPerDay"
}
```

**Response**:
```json
{
  "hasReached": false,
  "currentUsage": 3,
  "limit": 5,
  "plan": "free",
  "message": null
}
```

---

### Feedback

#### Submit Feedback
```
POST /feedback
```

Submit user feedback or feature request.

**Request**:
```json
{
  "type": "feature",
  "title": "Add dark mode",
  "description": "Would love to have a dark mode for late-night work",
  "email": "user@example.com"
}
```

**Response**:
```json
{
  "success": true,
  "message": "Feedback submitted successfully"
}
```

---

### Webhooks

#### Stripe Webhook
```
POST /webhooks/stripe
```

Receive payment notifications.

**Event Types**:
- `checkout.session.completed` - Payment successful
- `charge.refunded` - Refund processed

---

#### Resend Webhook
```
POST /webhooks/resend
```

Receive email event notifications.

**Event Types**:
- `email.sent` - Email sent
- `email.delivered` - Email delivered
- `email.opened` - Email opened
- `email.clicked` - Link clicked
- `email.bounced` - Email bounced

---

## 🔐 Error Handling

All errors follow this format:

```json
{
  "error": "Error message",
  "code": "ERROR_CODE",
  "status": 400
}
```

### Common Error Codes

| Code | Status | Description |
|------|--------|-------------|
| `UNAUTHORIZED` | 401 | Missing or invalid authentication |
| `FORBIDDEN` | 403 | User doesn't have permission |
| `NOT_FOUND` | 404 | Resource not found |
| `BAD_REQUEST` | 400 | Invalid request parameters |
| `RATE_LIMITED` | 429 | Too many requests |
| `INTERNAL_ERROR` | 500 | Server error |

---

## 💾 Rate Limiting

Rate limits are applied per endpoint:

| Endpoint | Limit | Window |
|----------|-------|--------|
| `/leads/discover` | 10 | 1 hour |
| `/drafts/generate` | 50 | 1 hour |
| `/drafts/:id/send` | 50 | 24 hours |
| `/feedback` | 5 | 1 hour |

Response headers include:
```
X-RateLimit-Limit: 10
X-RateLimit-Remaining: 7
X-RateLimit-Reset: 1641902400
```

---

## 📦 Pagination

Large result sets use cursor-based pagination:

```json
{
  "data": [...],
  "pagination": {
    "page": 1,
    "pageSize": 20,
    "total": 250,
    "hasMore": true,
    "cursor": "eyJpZCI6IDEwMH0="
  }
}
```

---

## 🔄 Asynchronous Operations

Long-running operations return a task ID:

```json
{
  "task_id": "task_123",
  "status": "processing",
  "progress": 0.45
}
```

Poll for status:
```
GET /tasks/:taskId
```

---

## 📊 Response Formats

### Success Response
```json
{
  "success": true,
  "data": {...},
  "meta": {
    "timestamp": "2025-01-11T10:30:00Z",
    "version": "1.0"
  }
}
```

### Error Response
```json
{
  "success": false,
  "error": "Error message",
  "code": "ERROR_CODE"
}
```

---

## 🧪 Testing Endpoints

### Test Authentication
```bash
curl -X GET https://quoteleads.vercel.app/api/user \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Test Rate Limiting
```bash
for i in {1..15}; do
  curl -X POST https://quoteleads.vercel.app/api/feedback
done
```

---

## 📝 Changelog

### v1.0 (Current)
- Initial API release
- Lead discovery
- Email generation and sending
- Engagement tracking
- Plan management
- Feedback submission

### v1.1 (Planned)
- Sequence automation
- Advanced filtering
- Bulk operations
- Analytics dashboard
- Custom fields

---

## 🔗 Resources

- [Postman Collection](https://www.postman.com/quoteleads)
- [OpenAPI Spec](./openapi.yaml) (coming soon)
- [SDK Documentation](./SDK.md) (coming soon)
- [Webhook Events](./WEBHOOKS.md) (coming soon)

---

## 💬 Support

- **Documentation**: https://docs.quoteleads.io
- **Issues**: https://github.com/quoteleads/quoteleads/issues
- **Email**: support@quoteleads.io

---

*Last Updated: January 11, 2025*  
*API Version: 1.0*

