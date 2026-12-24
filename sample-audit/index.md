# Sample AI Search Visibility Audit: Calendly

Independent sample by Umer Daraz Khan, 24 December 2026. Calendly isn't a client and had no part in it.

AI assistants named Calendly in 135 of 140 answers and named it first in 69. Perplexity linked to calendly.com in 0 of 35.

## By engine

| Engine | Named | Named first | Linked to calendly.com |
| --- | --- | --- | --- |
| ChatGPT | 35 of 35 | 17 of 35 | 35 of 35 |
| Gemini | 35 of 35 | 16 of 35 | 8 of 35 |
| Google AI Overviews | 33 of 35 | 15 of 35 | 28 of 35 |
| Perplexity | 32 of 35 | 21 of 35 | 0 of 35 |

## By question

| Question | Named | Named first | Rivals named most |
| --- | --- | --- | --- |
| Best free appointment scheduling app | 17 of 20 | 0 of 20 | Square Appointments (20), Setmore (20) |
| Cheapest way to let customers book a time on my calendar | 18 of 20 | 4 of 20 | Cal.com (17), Setmore (17) |
| Best scheduling software for consultants who take payment at booking | 20 of 20 | 4 of 20 | Acuity Scheduling (20), Square Appointments (17) |
| Best scheduling tool that works with Salesforce | 20 of 20 | 4 of 20 | Chili Piper (20), Salesforce Scheduler (17) |
| Best scheduling tool for sales teams with round robin booking | 20 of 20 | 17 of 20 | Chili Piper (20), Cal.com (16) |
| Best appointment booking software for recruiters | 20 of 20 | 20 of 20 | GoodTime (15), ModernLoop (12) |
| Best meeting scheduling software for small businesses | 20 of 20 | 20 of 20 | Acuity Scheduling (18), Cal.com (18) |

## Technical check

- Can AI crawlers read the site? Yes. robots.txt doesn't block ChatGPT, Gemini or Perplexity. It does block Common Crawl from almost everything.
- Is there an llms.txt file? Yes. It's detailed and links to the main product, integration and pricing pages.
- Does the pricing schema match the page? No. Enterprise is listed at $0. The page says it starts at $15,000 a year.
- Do visitors and machines see the same price? No. The page opened at $18 for Standard with Notetaker on. The page source says $10.
- Is the FAQ marked up? Yes. The pricing, small business and scheduling pages all have FAQ schema.
- Do the main pages have a title, description and canonical? Yes. All the public pages I checked have them.

## The 10 fixes, in order

1. **Correct the Enterprise price in the page data** (Developer). The pricing page says Enterprise starts at $15,000 a year. The schema on the same page says $0. A machine reading only the schema sees a free Enterprise plan.
2. **Compare yourself with Cal.com in public** (Content). AI named Cal.com in 95 of 140 answers, more than any other rival. Calendly's comparison hub covers Acuity, Doodle, TidyCal and others, but I found no Cal.com page. Its own list of the best appointment scheduling apps, updated in August 2026, doesn't mention Cal.com either.
3. **Publish a page on the best free scheduling apps** (Content). Calendly was named first in 0 of 20 answers to the free app question. Cal.com and Zoho each have their own page on this topic, and Perplexity used both in all 5 of its answers.
4. **Get onto the pages Perplexity reads** (PR and partnerships). Perplexity linked to calendly.com in 0 of 35 answers. For the free app question it used the same third-party pages every time, including Fit Small Business, G2 and Rankozo. Check what each one says about Calendly and send corrections.
5. **Put the Notetaker prices in the page data** (Developer). When I opened the pricing page, Notetaker was switched on and Standard showed $18. The page source and schema only give $10. Add the $18 and $24 Plus plans so both versions agree.
6. **Build a stronger page for paid consultations** (Content). Calendly was named first in 4 of 20 answers about taking payment at booking. Acuity Scheduling was named in all 20. Show deposits, packages and refunds with real screenshots.
7. **Answer the Salesforce question in full** (Product marketing). Calendly was named first in 4 of 20 answers. Chili Piper was named in all 20. Add a section on routing, record updates and which plan includes each one.
8. **Say in a sentence which plan includes HubSpot** (Content). One Perplexity answer said HubSpot needs the Teams plan. Calendly's pricing page lists HubSpot under Standard. The HubSpot page only shows plan names as labels, so write it out.
9. **Fix the /integrations address** (Developer). calendly.com/integrations sends visitors to the login page. The real page is /integration. Redirect one to the other.
10. **Tidy two small technical issues** (Developer). The sitemap lists /compare, which redirects to a blog address. The /scheduling page has two H1 headings.

## Method

10 questions, 4 engines, 5 runs each, United States, 24 December 2026. Totals use 140 of 200 answers: two questions name Calendly and one asks for open source tools, so they are left out.

Book an audit: umerdoesai@gmail.com ($350, or $199 for the first 3 clients)
