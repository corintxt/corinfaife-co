---
title: Generate token with openssl
date: 2026/12/22
tag: ssl, CLI
author: Corin
---

# Generate a token with OpenSSL

A simple form of authentication between applications relies on a shared secret, i.e. an alphanumeric string that must be transmitted by the bearer and match with the receiver. 

To generate a random hexadecimal token of a certain length (in this case 32 characters):

```bash
openssl rand -hex 32
```

This will give you a suitable authentication token.