# BéninActu Security Specification (No Login / Newsletter Only)

## Data Invariants
1. `newsletter_subscribers/{subscriberId}` is **strictly create-only** from the client so visitors can subscribe without creating an account, while `get`, `list`, `update`, and `delete` are denied to prevent any PII/email exposure or scraping.
2. Subscriber payloads must contain exact allowed keys (`email`, `language`, `frequency`, `createdAt`, and optional `name`, `regions`), valid email pattern, bounded strings, bounded `regions` array (`<= 7`), and server timestamp `request.time`.
3. `articles/{articleId}` and `briefings/{briefId}` are publicly readable and deny unauthenticated client writes.

## Dirty Dozen Payloads (Must All Be Denied)
1. Reading any `newsletter_subscribers` doc (`GET /newsletter_subscribers/abc`).
2. Listing `newsletter_subscribers` (`LIST /newsletter_subscribers`).
3. Updating or deleting a subscriber doc.
4. Invalid email format (`email: "not-an-email"`).
5. Oversized email (`> 160` chars) or name (`> 80` chars).
6. Shadow field injection (`{ ..., isAdmin: true }`).
7. Invalid language (`language: "xx"`) or frequency (`frequency: "hourly"`).
8. Unbounded `regions` array (`50` elements).
9. Client timestamp forgery (`createdAt != request.time`).
10. ID poisoning (`subscriberId` with invalid chars or `> 128` chars).
11. Unauthenticated write to `/articles/{id}`.
12. Unauthenticated write to `/briefings/{id}`.
