# Road data access audit — November 30, 2026 Pacific

Runtime key presence was checked without recording credential values. Colorado (`COTRIP_API_KEY`), Utah (`UDOT_API_KEY`) and Idaho (`IDAHO_511_API_KEY`) are already configured. California, Oregon and Washington collectors use public sources.

## Confirmed additional access needs

Resort counts describe directory coverage potentially helped by an integration; a key alone does not complete route matching or enable a new adapter.

| Priority | State | Resorts | Required access | Official registration/documentation |
|---|---|---:|---|---|
| 1 | Pennsylvania | 10 | Approved PennDOT RCRS feed credentials; HTTP Basic username/password, rather than one API key | https://www.pa.gov/services/penndot/request-access-to-transportation-related-data-feeds ; https://www.pa.gov/agencies/penndot/programs-and-doing-business/online-services/developer-resources-documentation-api |
| 2 | Ohio | 4 | OHGO API key after email registration | https://publicapi.ohgo.com/docs/registration ; https://publicapi.ohgo.com/docs/api-key |
| 3 | Wisconsin | 2 | 511WI registered account and developer key | https://511wi.gov/developers/doc |
| 4 | Alaska | 1 | Alaska511 registered account and developer key | https://511.alaska.gov/developers/doc |

Wisconsin and Alaska document ten calls per 60 seconds. Cache shared statewide responses instead of requesting once per resort. New adapters remain to be implemented and verified after access is available. Preserve official-link fallback until a matching live feed is connected. Do not label a road clear merely because a feed returns no incidents.

## Public-feed opportunities

- Vermont (7), New Hampshire (5), Maine (2): official shared portal https://nec-por.ne-compass.com/DeveloperPortal lists live incident, lane closure, sensor and traffic datasets. Public XML download URLs are exposed without an API key on the portal. Integration and route matching remain; review portal terms before use.
- British Columbia (10): investigate public DriveBC Open511 endpoint https://api.open511.gov.bc.ca/ . Existing resort road panels still use official links; adapter not yet connected.

## Still unverified

Michigan, Wyoming, Montana, New Mexico, Minnesota, West Virginia, New York, Missouri and Indiana need further official feed research. Do not request speculative API keys. Ontario, Alberta and Quebec also need separate Canadian source/access verification. Link-only coverage does not establish a credential requirement.

No new road adapters or runtime credentials were added in this pass.
