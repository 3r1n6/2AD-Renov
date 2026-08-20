# Sitemap and content model

## Proposed sitemap

```text
Home
├── Services
│   ├── Complete renovations
│   ├── Apartment renovations
│   ├── Bathroom renovations
│   ├── Living-room renovations
│   ├── Bedroom renovations
│   └── Building renovations
├── Projects
│   └── Project detail
├── Our process
├── About
├── Areas served
├── Request a quote
└── Legal
    ├── Privacy policy
    └── Cookie policy
```

Service names are placeholders and must be aligned with the company’s actual
offer. Location pages should only be created when each page can provide distinct,
useful content; duplicate district pages should not be generated for SEO.

All public content routes will have Italian and English equivalents. Italian is
the default content language and the source from which translations are managed.

## Page responsibilities

| Page | Visitor question | Primary action |
| --- | --- | --- |
| Home | Can this company handle my renovation? | Request a quote |
| Services | Do they offer the work I need? | Open a relevant service |
| Service detail | How do they deliver this type of work? | Discuss this service |
| Projects | Can I trust the quality of their work? | View a case study |
| Project detail | What exactly did they achieve? | Request a similar project |
| Process | What will working with them feel like? | Start an enquiry |
| About | Who are they, and why trust them? | Contact the team |
| Areas served | Will they work at my location? | Confirm availability |
| Quote | What information do they need from me? | Submit an enquiry |

## Core content entities

### Company

- Legal and display names
- Contact channels
- Address, coordinates, and opening hours
- Service area
- Social profiles
- Credentials and trust claims

### Service

- Slug and title
- Short and long descriptions
- Suitable customer/project types
- Scope and exclusions
- Process steps
- Related projects
- Frequently asked questions
- Search and sharing metadata

### Project

- Slug and title
- Generalized location (subject to customer privacy)
- Renovation type
- Summary and scope
- Challenges and solutions
- Duration or completion date, when publishable
- Before-and-after images with alternative text
- Related services
- Testimonial, when permission exists

### Testimonial

- Quote
- Customer attribution preference
- Related project or service
- Publication permission status

Content schemas should be typed and validated so incomplete content fails during
development rather than producing a broken page.
