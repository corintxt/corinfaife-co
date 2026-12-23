---
title: Encrypt a file from command line with GPG
date: 2026/12/23
tag: GPG, encryption, security
author: Corin
---

# Encrypt a file from command line with GPG

The simplest way to encrypt a file for yourself:

```bash
gpg -c myfile.txt
```

You'll then be prompted to enter a passphrase which will decrypt it. Sharing the passphrase with someone else will also allow them to decrypt the file.

For more security, you can encrypt it for a specific recipient if you have their public key:

1. Import the public key they sent you:

```bash
gpg --import their-key.asc
```

2. Encrypt the file:
```bash
gpg -e -r them@example.com -r you@example.com myfile.txt
```

The second -r adds you as a recipient, so you can open the encrypted copy too. You can add more -r entries for more recipients.