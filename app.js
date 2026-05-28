curl 'https://graph.facebook.com/v23.0/<2253937042009325>/messages' \
-H 'Content-Type: application/json' \
-H 'Authorization: Bearer <EAFZBTGlIRGFoBRlqnfbeGvZAeosLIhZAzkfit0RSUvB7IaEqMqJrJcXcVKvrEFBhh8t60a0ukzt46ODBHtwe6lnIlZBHcwm0JcafXT7oSh93zoftpoHlWpUktvyvv6x2RzbvRL6BkqTbPoQgqFPtoSeNWFjaJ1aDT6QrvQBpDMKnBzLpag0hpG2yI0w8rQZDZD>' \
-d '
{
  "messaging_product": "whatsapp",
  "recipient_type": "individual",
  "to": "<2253937042009325>",
  "type": "text",
  "text": {
    "body": "Hello!"
  }
}'
