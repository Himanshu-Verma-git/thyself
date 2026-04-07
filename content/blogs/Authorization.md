04-03-2026 : 00:22
Tags: [[Proxy, Load Balancer & API Gateway]] [[SYSTEM_DESIGN]]

Authentication is the point of verification of a client/user, do they have the right to access/request services from the server.
There are authentication methods(tools) and framework(rules).

Following are authentication methods and frameworks

![[Pasted image 20260304002549.png]]

# Basic Auth Methods
## Basic
The user request contains the user credentials(username and password) encoded and encrypted directly into the request header.
Usually 64 bit encoding.

- The user(credential code) is verified at server via database.
- Not secure without HTTPS.
- User side insecurity.
- High overhead.
## Digest
Similar to basic with addition to that the user credentials ar eencoded in hash of higher complexity.
- Same problems as above
## API Keys
The user sends the request along with a API key(a string), this key is verified at server via database. This API key is the key point of security.
- Used to map scope of user auth.
- Allow for hash mapping.
- API key is the sole source of vulnerability, if user exposes key then anyone can use it.
- The API key don't store any information themselves and are random string.
## Session based
- Use of cookies to start and maintain a session.
- At login server creates a session and send the session token to client. This session is time bound.
## Token Based
Similar to API keys, client sends a token(string) along with the request. This token has 2 parts(usually): type and token value. The auth server validates the credentials without need of database lookup(Stateless).
- Token themselves store data about the user.
- Can