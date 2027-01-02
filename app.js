(() => {
"use strict";
/* ===================== Constantes base (logo, puntos de auditoría, parámetros, librerías de exportación) ===================== */
const LOGO = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAlgAAABPCAQAAACdI3NdAAAtX0lEQVR42u2dd7xUxdnHvzNnb+FyQXpHQFGwxULsKIhCBMXYTURjjQWxAYIithhjRw0W7JqY2HuNDTWWAIoVbCAISu/cvntm3j/OuXt3z5ndPWd3b+G9d87HaPbuzpl55nl+8zzPPPM80NJa2v/HJlpI0LKsLa2lbSlcrZusROmWBcqVvDIr4BLYaYkvkVktjp3wBlmvs1eG8cksQdwORLEg89GoPM1fJ/yTTct2BVWjCqWFDbRnU6A1yV+TiEAzd1ZVowN918qSs1Wat4sseqmPkVghpEu3aFjNp1lJMPj/ewMWKAo5g6MZRbQBwQqXviVsRVe605VutEGgKWMta1jPStZRSTmxBIFVgWCrpSUtsGZr+qBCwZdGU8RnbEIYCS7QbEdPahCBe9VoImxiHlG3h470pTJrnSfT2wr4jkrf5/3pHpIWCotKPgvAeJ3oj5W2b0WEJSx2jZrudMYOQcHkFqOaKjZTnqCxBTdJBJo+9Kcy1PsVEptv2ZCCL+ofrGBXJnAiFgfyX2S9w3Sd+dmXHdmNwfSmLW1pm6QdV1DBZsrZwI98w08s42dWBliVjuzu6okiIFeDppDv+TnFN3qyHSJAfxrBjyxFoBFoOrEnFchQIwHJAn5OwQu92C7AzJxf/sCvTi8RJDYncC2gqEYHUNNsJEVoIgzhkxSDkdhcwNnE0FQHMG00NoVICpjN71mLRBLjEO6lGkk1Ou/GoaKAU3nDx9LnMA6NTU0goLSJUIDkG/aO75ypAeAAHqGYGmLG2SgERUj+xjVIwOZEpqDRWc7fppINrGItK/iVOXxFhatvBTFcLGKcxDVUIal2dYhM77MowGIDx/JfZIMaZNI1sbbhFM6gJwrNWQ0AWI75aXEoIxjC9rRKMOuVa/opNMWU0AmAwUANm/meb1jILD5nUxqO2ZbH6AREiQaSTItCBDZn8ahBMgWafZlBe6oySkchFuOYEQes7XgeCxF4JBEKgRrONAKWIw0zaE2VqzSl7qkYwVk8XMtRAujBGJ5mnbvoQZ6V3MfRtE6JjwLYjvN4h7LAfcb4kqvY2xUNAXTmZB5nfYhxhXsu9IxfAH34M29SHqKXhfyNfQOxd1uO4yVq0vT1JefT29UWoDen8iIb8zLX5czlTg6kTdxIzKw59OJ0nmdDiLcs4U4OS8MX9dn6cjU/otHYxNAsple9ekEdH0wrjue1OJcrolTFqVFNZcJqVxMjRiyJXmv4nCcZQz8Kje8oYH+mMJdoANrbaDSLuIWRtE456hKG82yAntZyJV0S1rGIIVzFF+5bgjzf81eGpxiJANowmlcD9LOWSXQwcdQALuMbNDY2yvjYKDRzXKEKtgPtw12sQhNL0acihibKsxzhCpO3bculfOWyoW14MgOh8yT/KorNjSkESzCYh6lKOWrbHbXmPU52d87g7VC+9fUcRbOKS2ln+P5ApjLfnUeY+av4vFUCLT5kDK0CaUy1bWeuY0EGvtBoPuAMujaSW2MXbmSpO2s7LnTnApF69FrBcF5z36cSVmMZb3APf+ZIRnIU5/MQM91tp45iDi1r12UVx6fZRko5ghfc9Uu1AjaajzmTLoFGfxGVKdYzhkLzKnsZf7cVx/C6S99U0qzQvMsYOgQYRxHXUuPyqAkXNE+yi3nJhWtX3p5GADRVXOMKaGbPRt3utjvvur83o/mPjEw4afGOzLG870AZ+lBoVvAU/+Zx/u15nuA53mVFwptszy+fTXuK8nvmx/ctEy2WMZaSgLRIpkl/vo0viEYTRfM5gxIEwbsufbg7/l7vOFb6Zv4kLzOLygSYqmUC7cLs0EB+kTpa9OdfxvfXflbGeZSGpEU+oeOiuBAl0vQFiuppPBbQjr9T7oKQQ2WNZj7ns7MPeorZi0vj+p9KoF0t4E9JAa4ifpJ/KhtSSpFG8ze2MsqQn14WcJdLo+QniqaSKcYtrVaeizg35Uicz8a7pnEm2ltIBM8ZpMyRjs2ci0wN5NIl2NXGfVuhiXIB4Hi+gi+tBFrznnGKNoqF7OiSUaQd119d9PYS+CWKsYhg+Z4CWtGZbTmSF1iZwFS181mUYdQ78rkRshSaVYxyaRFWIAqBMS6I1I7pPbqn7Kt2/jca1kWhec0w80JK6c6uXMp8YknzjrmsMCGQ67Xu/RYPx7UX7xgqOCpLWuTL7d2bb5OAQLt6626BzN9s4Oq3fJ7AUco1oy6kvfudSJwjI/ERdOB8Vw+0PRRUXJ9mpMLlxyOo8piUtVIQ5fIQKxBBsCO/etbT0fPnsx+pQw6E+4Y/UZ2kIdbJcw1nhxiJBQyh0oMNzrg+YVcyhvZYQAkfJLF4nSb0HIUuPodjqAiwq29YtQI3BijIiMWCrfjQ10MUzfOB1P4uXMEPCbuAQrMhzVycUe/nW9ZaJn2dAmRWHhKJpC8r3DHYaD6iSwbBsoAOzPKti0LzUob3Hc+sJO2oVre7k+LAvqYI0IOFhhW00dwG9XSWGxyypvrWyUZzWd69aY7W8EfWu5qrjutYb7inXpZh662FHOjJw1R7IMtGc3+CPm3mmgLgPrTPBxpF8xGFWIElUwAlzPZt4JqX6OZKW3oNTfK0YSt3pFGEkAuBoBOrkvjK+a/HaJdxJAkKtvLtV5ooJ2ftExAInjCK248UB9znYbJRhX2BQtd4Sfc4btnpRF1CKzSb6JiWoS1gokeJrwWstyjJ0txwNIJlceiYT58APiVHKLVhXV7OOPN23OEx6Bzhnk4kMNBIYLpRN9jE/o1gCHrH1o+FntEpNF/Ez+3yB40wGTvhXc6283dKMsJ2rbZwHD8lmJJOTy9SmoELChAcTrmPA2wUE4GCULMo5dMEeXT8yFcgAnk3LeBPPuBU2FRzSij/qAC6siaBN2NoNnFJwJG4mLYvaw2Lv5Tts96vLOBc3+5go7knBOTtz0bPHu8AVkEgf4yzoH/kp7jYV7BD2l8KBG35j0+vUGh+Ze8sqWEh2IeN7g69kgMDmS0SwSFsMKzLywG0I7jM98somosDs5dA8HvDgYbmY/MZTgO73eGqJD+d81QyKpQAZRYvwdVJ24azlV/p8z+mP1vchbcSuMpGM5deGXqQQGe+NXDAJvYINUsLwc4sj/cUQ7OKMXFXSBA6bO9uucnSvNR17wTfagRDqIr3FEXzC0eH8YVawHYsSrlbZceYEeBYN6Iomd0nBByaAPr5iBQcsOrckfszz51dDcMykFcAB7PJJwiOfmJlRY0IcIXL9DEXMkSgddmFX7IALFwV/S6fIaJYw+4BaSeA3/ocBTE0zwamf/01CxjEOp8vRHNvHgFLIpmccC5ae5RzHZEQARQOZHXn0biWZaNZldHf5ugcn3jsFIVmOZ1DrUDEVR+i8bl8z0EhzHpHa//BQ+0Ymm/oERI64Za4zWOj+Yb9wjkYJNDTPXhPJsusHBlquM/QjKE5NfDOBB1ZnBNg1Srle/GjyyyZFdg6U8jrvVnH4CyEQSJoz5eutvkCbQICtgS2NZo9Lweiv6C9b3d2TJHgfLEt1Qb6PxLYfV+/gHUImw17/vdskxfIclZpDGU+f8s/aR36DRJow53x8ABNWQBN2wLeNkjm0lCOGomgTfw4SaH5L7/JYgZfGwDrU9qH6EkCvfgpfo6teYcB6X9v/lON8RZWrjHD6ykzXKatDNGDnfMYNArJbC5iEwLB9oG8R7fzky8aV9GeSZRkIaqa49mZGBGWcT2bCX45OZohmj4d5STr+TveQFnNoSFgN2aMXq9GNzJcOVdyDqMU5QsE3p4D8wKnAs1e3EDrhHcoBJ8ymXJ3BMGbQrKZi7nTjdGHiDEGzy+ttoFfbGIhZijQjGM3NBKF4BX+xFdYoWdgGzkkSvDLXwK4iH4oJBrBs5zM9+lHIlMMRqUArFwWPka18dNwwp57U0he5SYUBPDKKSQLucGnBwkUh3KUR0SCMEtXJrnu8PuYFWpfc9ZFZzlrwdOsSAJe56LwOSH2RG0Ew8ZuAk0XhvrG58DIKIqwc4QsgaIzN9ELO04rjaCcq1iGlcWaKCRRJnKfu4kX0C3rtQ3zK4nNAUxyNVDJE5zNIveKUe5vDZOnQ2AzitPc+4+ShzibZZlGEgawcgWLqE9v0xDyRn1+boZpJNP4L9A6wLxsBI8x06NjCTQFXEnXUPf8BJor2QYbi8+5KyRdc7nZr4E1zDT8ZSCtE8QwG+2tKbQhDHBv73nb4BwOixLbOIag4kabBgSP8J/QukniFlLNBF7AIoakh/tZNj0FD09R9GUG7dCAxWOMZRkiqzXUgfUus3mr2IE76IBCILmHC1mb+QaqbCB20kDMqE01BrtrBJVcC7RzASlTq2QyNZ5FslBsz/gQMCJRDOZ0NJIoN7KmAbIJJMPlR545OCEW2ze6UZerzgyH0Mq9pqs9FO/CYTludQLN/lzkg4UVTHN9gtnzYRnn8hURcDN5ZNMqA/NfjI48zI6ouE6zPq95NaoDyrOFzdY8RH9sJIJpXERZEMNa0jybTYR3+IielAZaLskc7vARVKC4kL0C6lgSKOIairGRvMyToT0fuQP1LwZTpwvbsSVnRhPA1gxDI/mIJ3wzsRiWUzSWQGNxMW19HrJ7+SnHLUdjsYIzWQ70znqUQX1GijY8ylBiaCwe4GwqskzRmNtIJDadeIB9iCEQ3MgEaoIBZ3MFLEezm8RPtCdIbiCQ3MoCj4UtcK5vFgQ86VOMYRgxLNZzdaPMeoOPiWOQdCt/ywSswfQHBI9zH2VJgiOBPRmSA69LYCSjkuBKAxt5OA+OEhvJHCajaR0i9DN8s4A2PMphKCQWjzAO1cAafp3W255HGY6NRHITl2VIMdMCWC6jfcwYVgYyFxSClUwl5mFRSZRhnIadUZ0XKLozFY1CcAdfZ+WqzbXFjBwQ3eJX8hg0gpV8ygd85lkjTTuDQz44HCqK+LNrcNbBjOAfLMmLOaUQ/Jtn6Ru/h1gfIGFTzAyOIoZG8ijnUgONAFcWirY8xChiSCS3MSVMDv7mC1gOMy6jJsRO+CT/8QGTRYRL6JXC4ZvcLqYfNoV84R5nN3wr9Al7BJtf2HJLI0g02zIEAcziaxQf+DxymuH0yNJPJ9DszaFJZr9GUM1zgdJdBuWuS/l3ipxY+eBzRSF3cyIxBBYPcTpVjQJXDnA+yJFEkQhu5xJjoEYLYKXYm2Wob8Nk1vp0LJv+TMiw+BLNvq67XXMNaxvcf+W09oY5LWbeFg1YcCQd0ER5jwrgCdb7QlB2Ye8suV0BJ1Po0a8sPmF2lqdrJs4SLOQCvquXdZBoWvF3TkUhsHiEsS4fNryCoGjN/RyLjYVkOpdhh5OE5g1Y4fYYjWQed/kIbKE5hwPS6FjOZdOJdEQheZwX8sbqYRlma9/8NUtZkvXRfOPryDZFHIoAlvEqIPiO2UklNwQ2BRyNzCIaSwDdOQ5vnjKYRQWRvAm9DlXNJqzHqIhbONvVru5nLNWNZAxqSrmXk+LG4CSqwhrVzR2wwgvIXXzmE29NMVdTlFJjEyh+z+HYSFZzeaM5uLUv6ttC8HQO4ahNwSDcjb3QCObwsyugT/k0LNifbQh/tCARHOMmxqujosVGXsiz0Ot6KY4mUFjcxFi3mMkMLqCyEQqEOJZIK+5hjJsTfhpTqAqv57UAVjh9TLCKm6n20E2gGMqpKYjvuNsvpBCF4DoWNwrDCKAbB/rmM59/NJK+lx8xh2G0xUbxPNXuQcZMfk06/5Jo+jEiC1jWaI5CJ9FHA+uYuwVQTQKF3MoFrjE4g0uyAYk86XlbcRcnucdT07iCqmzOKJsfYOWmeGsEz/Mc+KLeJRe7t6JM7QwGYVPAB9zfSPpVBM2JtE/wxSgElVxC2Ras7ypK+RMQYSGzXD3FYglvkxySrICRFIV0vEsU/djeE7QigM+oafKBIBJFhFu4EBuQzGBisODMejAGFe24ndOwEUhuZyoV2Y2kuQGWyFHx1kAN0/jFoyVZKAYw3qA7STSDOBeJoIK/ZrtQeVDIO3N6wp6mkAiu5bVGOq/M13ruzkAU8D4/uTMRKF4jluRhsoAR7BISZCzgd/Q0XFx6c4vgdIubON+Fq3uYQHmjGYOtuZFTXbi6lcnZ63mymcGVZg+2JpcwSY3gU+73lRoXwB8Y4vFjCTQRLqAHNpJ/8G4jmYMCxZXsFI8XU0hiXMvNjTKefK7nWW6QwZvuxRwnAOUNFns2Bk0hh4fUsDQwwGj6fUvT9vo5typu4SIUGov7mJj3qPYwWvDNnIUCJDdxKdF8BqxKoD1zDVl3PsxB0CUwgCWefExRNIcRPB9WOzePVXb5sAqA3VjAieRWmEAi6Mb/DOmCNa+wVZIBIYHRVBPDZoEbjZ09BXu65b7C5cNyjOCz4mWdnEzkqzk7QxVq//v7uFVikuk/HRolRbJA0NGtivQdpQlzsYDpnqSLNpp5tA6VhgWKed1Q36DGrR3Z0K0A+I+n2o1C87VHhiSCAqbFKzQ+ELKwW7A215AP622PLEqgxE0daaO5PkRS7jxoWCLHpzFbAVF6ch/bGpPchGkKyQpuM9x+0ozg6IRd3CkXOZ5CNJLbWNDg+oykAIVmHHchEdhoLDSvcyj3orZo/cpCcwydUGhepyxhLgrBvT7Pk2ZbhoUI9nQuhu/hgSYFzGddk3d7XMPFKBQWD3AOlY3iiHDM0r8w1tWurmdKTpfFQwKWTlsVLXMt2VgjCYdTxSNKPx5nT6rzEJ2sELzA84YMWQVMoneSY/s0hhIlwkz+VW+Qbd4eJBJFlK25l+lEiCGIIPmQ0xjFZ24h9S23aSQjsdxMX8LDqd8yB5KisWIUcVwoqkIPuhDzScnCnDe9+tU7Lf7CZSgUER5iLLFGMgYhwnVMcHND3MiUuKGddQuTWrWEDlnff7OooiuF9aZIm/U3HWdfOIG/0h+dl0rAGkk1N3EIHZK8IhaKgZzNVDdpsGZrJqKJUM5NbKinq6apjhE00Jc/cAoD3bXexFO8wQtuAKViS24RYuzCYBQWs/nKE7stsLmPPZNObS3gAPrwc8B10GCoZK2Btb47pU0HrkBxOVPQCCI8yjhijXLF2bkfeCWT3TWYxhRk7lwXCfH6nZmbA9woiuspK4BMq2YW0IN9OI1DsAJcUQ6jY81lOlejkyBLAGN5idmuAXYlvbGx+Bdv15tS3oHtkualKaSEjgxgOLvRHahhOW/wOt+w0BVdmy29KWAInaimiGco8+XR0HzAKjonQJYkRl8O5J8BeVCD4YDGASyaqDGtgfFcjYWN5mHGUdNIxiBopjAVjSDGHUx2M4vSMIAFUEifJujHgJ250RfKWQtWpfTkQDdS2c6z21Ewg6PYNSntiEDRnss4ARubgzmBGBEWc3uorNvhGGMwP6T5hg1U8SiPs8g1ZKwtXLeqpXMRR6EpYAPvG2BFsICZnJC06hLNKfw7BFx3N366sUkClkOBC7mOCDEifMnF1DSSdqWBKVyLQCH5H9di19dIzKeEtRWDs3+ihiLbuZ8SBntq69UpNDGOJz/lyyVwLFFDYcsYJwMlfIgmSowJ5H5GYz4lTJyfcqsS1f13jFi8vP0vfMx0RtMz7tcL//6mc0oogN0ox0bzOpbh5CkCnEKNrzqxZqcQo33CdxYcRTOexgkISndK6FQUHEdFnB82cSb1eZaZ6pTQoe5kou7fFWs5qf5Gkhqw8v80FGDFXKbLL2A5Z3BP+UZko/majpzjzvA92uVBoNMBVub51/6mnK+5gt3dHsUWDVjXuQB9vtFSkEBXt2huMrTfFhhuLGb6VrcGzflNELAkcG7C+jgFVg+ox5GaActJkTMpDlfO//7CHvmRujAmYYyVOfmwiuhUL2xtU+ZqOcqFpArKqaKCGB3pTVtaQ6B8VeE9BlGu5BDaJfmxJIqduYd90VhUcT0b6tVrpKmIa1PlrGI9G9hMDRat6cP2dKAVuMloS9iZnTmTZ7iP75usJybInEsZhkCwhieMoZ0KyUre4izP7yRHcTkVgWYu6Wb8vIaml6FVM5abKInzucCmDXcx0nOvsv6NQYvJXEMkaSQ9uYMjWZs7v0UCk0PwLcfnkGa2hgE8mOQEzQ9YWczlMsrc3TaGTTVRotjEUBTTiW04nCPo5nGP54dJJN9xHbd4sn1LNMe5QvM4b2WuBZJTm8dkKqikhhrKqKCaaqIo14fXjYEcxkh6UFd1Z2vGczjTeZDKLdIBb2FzIDsD8Dar04jBM5zlCanUdOcInsAKUGDOolNKv2BT8+SexM2UJN2zsLDZhbs4gWiDbUyCKBdyFRHPSDSDuZGz6wM4U0e6v59jz335uV4i3Z8L8Os9eDquuObPJHTMqhJf+XAdL7z9M33ztBunjnR/McBvd+PRhDg65db8fZwegTetpmMSOv63m11KHJL23e2Z44l4j6J5PKBB3Ip1RpPwnDxyUD5MwvnACcQM1cljaP5ST2ahySR8Fxjn8/tpt8L1uJA2XQo2DK6NSSxkVk8ESat6YmqLYiwiWFhJ43OCJy0sBHM5hRvCJWMNaOhKKphC1Bea5xScupnF9R60J92Z187eGz5qofiCUxgbN4SEayT8gWfY1hAY2bSbQNGLEYDkG+akoa5gPa96tAuJZig7ZlkBsM4uaUqmtA08yfUGTrNQTOK4enGImG2OAu7k/hQ2xXUMy5XbwkW6qxyf+iKSnfDUva1Wl3Buq1cwlWn5iQXxMItkJv/wsX8Mi3d5pEFKTSTP3q/pOdks7+G0hAhtJ4hvX16mf4Oxc/7abgzARvAKGzOM/W3WJwmyRNGNAwJuR5uNmn5xk4TxG3jDCBRF3MLOCSVg6xewJIJL+dxncksUbZhBj9y4rXlka9AoJDbX8DqRvHsgNIKrWObZyTXwBWWNUhvHNH+weIqrEhzUAonNDjwWsnp14+tXFsdQhGAzb2IRca8hmZ+v+MLjdRLASbQKoGPFfHUcnRakXnhDN0k5F7DQ55OUKLbmbto30LakgHWczDpfvJ+FYjsezs2f1nzSyygsyvkrGyjNOxxoVrDAwMQFTegsyQHtabySxNIWNezNzXFB3jJaD/YCJJ/xPjY1KTV6G8UmnsNO2jacGK4gubEUK43QtFUTBCyNxY9cRLnPMJTYHMAVDeZ410SYxzhD4m0LmxH8BY2VLbdFoBlBluATzufHemA3K8VdRt2kWFoQ5e8MoTRhty1EcTKv8NQWlMhvONuikCylD5G0rgZJjHWU0zYJsDSlnMDsAAV0lxtNws5NMhxEIXmFW7jKmETyHL7k0QYat3M6PogJPi1WoriEL3kmW25rToDlEOixuOKa/763BArM5ENG+opoXMU7rNsCorIEmkIOoggNjGK/jKCjKKG1QX8cSmfWpJ2xQPOrb20F0ItCqpsctZzt8Rb2YiSxJMkWaFrxN+Yzp0HCWDQCwdXsxQGGkRRxO9/xTXYjaU6AVbfbaJpn00hiPM3vsBJi0iSwI8dzzxYQkyXQbM8Q9/91pGPWPe3MEJ5JO2OBZqmPW5w0AKVNNMGMpIyL6cdAj8dKoOjBrRyTNmotvzpWGefxMn080Y8SRU+mcTwbsptgc2uq2cJVbfuUtQaaHENJTkf9Ddf2o7cLvyrpfDj1ow0hJ4WMoCDtjJ1ah8LwaSd6NOEt6XsuZZMhzEZxANdQ1EAxcwrJ10yi3KejShTDuZKCbHKPtpT5am46FizmU58QCgaxe5M/K5QoijkK3Cp7iRFo6R6/iGrgEPqknbEGVrDZd86rgf5Ndn0VkpeZZoBfieZM/txg25JC8izT3YhEr5Uz1q1ELcKyQEtrXoAl2My3hs/buVddmrZBCAPZA+fkq4zygE+Zz4Bz0h8fRDpvpgaW8Lkxn9S+jZ7yOx1QKG7iWeO4C7jGTXrYMNxmcyOvGO4yaoqYyt7hwTPSIsPNsK3xia9CsJ3776ZrMitgFF3QxLiRlwPGuAli9OGOpJBFgU2E3/OoITN/XbPYzDwO9CR+1AiGM6lJa6KVXMIO7OjzZNl04C5GNdCFaI3FBi5hIP0NnqytuY0jWRWO41oAqwWwarWJ7Simsgl7sZyzrqGA4BceZHGI385hJKd7rujAIHZjdlp/kM18SDqicLSz7vTwhQo3JWCXLOJiXqDYAxQWit9wB8fTMJk6bATfcSkPU+qDLM2+3MA54dJNt5iEzbGtJmoApm60auIGoWBPhqDQbjH6oDdbCxC84QJPIvx145AM4gbvssLgxerMYYhGuQAdFLIs3uQKg1kosTmGKQ1oFkqe5Vajgao4lbPCReC3AFZzbOVUenY1AXSgmKYc767RDKMQgeAtooikm6PpHhvNx3xl2MkPpWOapEMai/n84KNVDMmQvOsn+aW8jeRWHjMEbkgUUzmiAS+9S27hFd9VHWe+V7J3mOTlLYDlkK550cH2MbEGqhqpFkxQ6mtacwIgmMcswgT/KiS/8rHhL/u5LvxUbwR4zvcNp/7ONnkWeV0PlL2Ir33XkAVQyD1s30BalkJQzjh+8fnNJJrOPEqX4M73FsByWEU1q/lGjL7L1VQ2YepLBAcyAICZoZP2CAQveu7ZCTSSUa5IpRI2eNpHF0mMrRmWR63IyUJXlHegWMuZrPXpNhJFD+4NdAE8Pxuk4GfOpcb3NoliAHcHp2QLYIGgFTs0yZQh9dVKKfGwiAAWNxJgtaV/gMMfgeYPgKaKD0LfVrDRzGSBQaRH0jOtUQjLeMyXhFmgOZVCt8Jj7nClOJKZ7Jhnw1ARYTaXGmhlYTOU693EQw2xKVm8wjWGZNYCm2O4HEUkyEhaAEugGcPTdGhG1OjicSM7//1jI1QIFsB4rqUgg6hKbPowFIHghyxz31bzksfwkij6clBGCXmUMs+ZmgXsz9A8aVeKntzIVoar1rm2GIIHeMAQxGChOI/T8gS5QcDT4haeNxioApspHBnMwG7ugOVctLiAGjZDs7m008kICN83OD9INDtyHmsyhlNI4Ah6EwX+x6os1koCT1PtMwqLGOWWu0+lGwj+x+uG1HiaiXkQdoGmmOvZnhX1puFO4UPD+AURrmXvBkvtp6nhPL725ddw0ozfyU5BwLMFsDRnsAtzG8kcagyPkfDdhNPAIr5oYMgWgGQSnVjiglfqb8Yo4QQEkiivZcW3GsFCPkAnCa5EM4zt0/5OYjOdjb7gBsFQjkLnJO7OhZnxnIRmAzVZr2l6Y2wtF/CrYfyK7txCtwbSshSS5ZxnuOfo6Jh30Dbz5TDZoAwqUrBtYzULxV5MABbnWJl5SzlnFEAX9jT85T1+qufqPv6xKI7ieFTGe/tOBNb+xLBYzJdZcY3GooJXPFwo0HTNGI0l+ITHPEahQFHABNrmkMnTMYdOcAu6L6Iqy36KMo7/c670hbI4cD2Y63wezexbej+UQvJfLnXLqHh54WD+ltE1kILU+YcWARS4RRaTP42E7id/BoliK26gMzGWZdjjM/fVEDFMIg9zFuzguTWogQoeb2DolCj6cxOtqGJZRi1BM9H9xsf8YgxCDKaHvMEyz5mZQHMyhRnWPsY05ns4RKDYj/Pd7E/Z0uBg7nEDdhehs4w+L8pIP8k/udtwDVmgOYUzs5qD6fuFGeRZI7mfB5GerCkCgeJcTst0bilTfFof+oJlVJ4jIZc4v+bRdRyEQrEmRziQFDSITiJz/L1Gc7jnwoZG8iLvEiSySeRtJooi7mYbNCtYktHTtR+/c2f/DTEiWYm1jcUPfIY/Jd8uDEpLW43gJ66mMolGjoifx4FZ6qURbPbnYdpjI7FZUY9bnibKdbxtvIZsMYWheQpwyAR7GohxFR8ZDFSB5Ar2Tz8SmQJaZIrv5uLjKKbUsCRFIQmSP9FXTOE8FJKa7JKJJTFfmwYwd511yb5XiWIgf0xaR6dowA2BNoN8FaKVCAqYwXBsBGvSOtGdYmXjKcBGUsFX5JYv9iliSRunwKaYMRnnJniauzw6ikDTnWn0CJ2YRyCJsQ//pLdrUkZZGWhtRQp66oyazXomscQHFBKbrtxJr9CQZQVWSrxm4UrGs9yYsasXd6SnpkwBLUUG0uRSUsHxnRQZ3HulIWCwOIUeI0MLDCjG81diaOBXlucgBgJoRTcDxVqRv2TMAihKAe8iYA8amJiUtcDJn3Q5X/mCC02tdUqNPKznUHEbp7rcsJ51aXjAwuageFLn5fyQA01t4FnjefAwuqT1RTkm0zW86DMoFYO4kzahztqc7fIgnqIfyhXcqKGkmPdXtstTwrddlmbkAoXkc6YYPFkWmp24ncJQm2Ern4PHMQmLA4xEMJvLqDTkyVIM4gaKU/OUNDJ/a2MYZSva5bS/t8ZU5LtziB7bpwCsaKiTGguF5nJujVfvWMqaHLXHTj6KCaA9Iq8nMKVGJtGB9neJQHExpyXd3IoS4V5mBIArDXQkYuSAMG7nCDbF3M95KJf6m41XsesAoYSp8SLsm3PWhSt9V3Qsogzg0AxUVEAZY/nQcztPYnMUtxMJfCNOAjbH8xS9E36zIcDMFK1obYSJrgEkUyH5F3caPIBO8OYEdLDgTZe3i4zIURqQBo8Zo8MEijGcE0bbsxCMosxTblqhWcfeWXtRJDDVU2TbecNzAXsQCI6g0lMe20axiF3jpkN6G1q44+/IvfFZKTT/wsoBigWCo3yluWNovqZr3vxuEjiOCs/8FZoFbOsCkjAk9BXxWcMlbjFcnVCw/nlEQFNEcIavCLmN5gt6JLxfpDXtAAbwenwWNprb07xfApPiJXw1c2mb06YpEFzqm0UMzSsUZPTASKAfc1y+S6bCP2kTYK2dlShgPFXue2t//wGdM/zeQrAbqw2SWc3RiEC3BQSlvJ/w5sRyuxUcD4EKcEkEQ9nsk0XNJg4OhBESQRc+MRS1VyjWMjqo3Dgvu904Jc1UyMq5LBAUuAvtFeyNbB1oihYww0Oi2nH9yGjfLPxPbTuM2Qksp9DckROsRIB/+UamiGFzeJYUM6/LA8YF1syJl2VInH2y+O3BEwlwpdz1vZ/igOdDEnjZQH+N5jMGZ6C/iOsCp7M4PguFJsaZKSHIAoZTlrBSv7BDTkcPEpiYQkyGBuACCfTkrbiA6gRqvuYmTjYfWYn459vyb8/vbTRPGN0wyXoUTDBIZgzNwwFdNhawAz8bKGCjWcfhBDnaKQBuMPBCDM1NgUEP9uTnFBK9nOFBRiKJALuzxN19vRP6hm0goNqY2KsEzjAyex1cWBnHtYdxerV7zFv8mb3okLafDozk8aS9zfn11SlciEHmFgEGs8FQJN5h4sKAC5j+LRYwmGWGtzgzKOefHMO2BlO+Ff05hn+wMQ7StWC1gQkBtStnlsPZZKS/jaaMFziZ3dkqJR0FvRnD+3HK1I58MyOMY3CyTe3Dwvg7HS3rfKAwK3rW5q96J4WQfIAVELJacTe2R8+KovmRP7nbk5Orq06/reWAUs5yAdurm9wJafXTCNCVL+Orl2xlrGMfoCCQbgPHETOoDjaacs6Ma3PpRjKQHwwYoVD8zG+ASMCRnEqNhxa1I1nNH0wjEQn/dmzbnbmX/QxnJhoQvMq5LI3/TmdkkdpvHcn9dDQwpuNuvIw7qXH/qlP0MJAHjeNK9KFoZvEzq9nEWjZS7SZMAUkJvenNHuztOl+tJFfs6fwjdImrOooN4jEGGJ2uGsE9XMZGsi0vVveWPbiX32aY/zK+YDnrKaeCAoopoR092JXu7jyle14EMd7mej4gU97JuvfvzSMMTPH+WnpW8SlLWZNAfxuI0I7e9GEfN9dCostfsJqD+do3Cse7cSh/ZzvP9xdwInMC8p9/FqVMZqrLy/61msZl8YwCOo2WYgOnchV943JRN6/neIj/ssnwuy6M4DSGuSshPP6xa7nayIN1Y+/BfRxmXAGF5EtO5Qtqowl1WqBQXMtUg+dRuVH9N8RPLLVxJP24j0OMnkuN4EPOYV6AkTjwPJ2xHnmsHUkFt3Mr69LJTi/G8kMKtb92H/qck+kSSuh24QY2puxVobF5jAONDmWn9eAsvk0xJp2w+3o/raHKfZK/mfz21eyftV+kPxNZbjR16/r/D6OMQQ/B29acz4I065Jq/nW6XoxY/O9VzORPtA5hBvdlPEtDv1+59K9J+S0bzRJ6GKlfwgRWGwxtzfccl4ZX0h3ZjOZVHwfoJI/eg+wU0MUBA5jBhvhvVbznSj5iMgczgI6U0obO7MIormcuts+HWMc3E0kXk9iZk/gsg2QuZSLbBHQvFPGiwbis7f8zjjM69wG6cQbzMozkB8bSK5DlINiKd43y4/T/HqOTrQYR98PsyQgOZzci1KRhZEUhVczmJd7im4wnS1uxL4fye/qi0pyWaQQR1vAmrzOTXz3W8q6MYDR7UJh2XHXnZbVYnOyEVthG74ITEjiSn0LHGJfwW4ZzNAOwMlJsM+/xCu+wMLSQFbjrsmuGdamdTWL8sI4XwqobywI+5nVeZ3NcU8h0eD2I3zGanQK+v/ZJdME7QmqivqMZDGe9j/qDuYjRxjXXFFDGizzJTMoCexl35SBGsB+t05xIaqCABTzDf5iV8W6phY1kKGcwkvaAkxlBxjXtctaykE1oOtGfdq7YKTeSSydQw+ZbPmIGXxgLQwh+w8GMZh+KqU6TDEZRiM08XuQtZmeoSy1R9OYNdjTSV1NIOW/xLO8k5Y+I8BtGMJpBFKXhBef3Mb7gZd5kTgYeE2h24VV6G9bF6amM13iOd+rqEEjgGGZ7zu8yP+v5kAEpNRMJnJdBKzI9S5junrZYwMHMoSx0H2GfhcZS5ukNjGOZa9if0j+reMpoFqd2j/6R2Qn6SXaPopw1LOI9rudEBibsbZmPEo7lS6rrmfrPe0IlLGBaIG78iiMz+h4lMJpZVIQaU4xvuCmjr9Zyt5Sh3Ma3blSRJkaUGoPGEKMmSc/VbGQJb3ElR6fQi5wa0++zOSRFY3zG6Ax8ZgEHUZ6hp1+4j7but3/DrNAjifI/RmXQ5CVwbEoLpfZZxJ2Ozhdxf7SEH10szCxO2t27S11W0ymIbTGPOR5NjjS7mwZKqHI9Lc7tw5/52uhxyF8TfG+oTptprBaLmOdSItjcBEVUhjzfKmBpiHXxvjVGNev4hZWsYBWr2ZiwFirQLCP84BZdrR/6O5eCYj4eivEslWkcv46GUhzg7oUGJEtZEL/cnvnqCAhKsJCGkSV77gQQ5T3e43b25FC2Ywc6p4SIWmhdwDJW8C2zWMyvRm9XIt8s53migddAux5blYEyNoKZ/JkRKSwf590lrErYwJYwHxWYFxz+yXyPRSF4hrHsn0Jrc6S/FasdH9qWUJq8peULmr1XTpvyWLec3GR1LuH29GMnetGT7nSnM22RKDaznrWsYRWrWM2v/MRKyuKmkhPQq5s1jUOMpAWwtizhCDuz2n90xrOjFurnMgev1ioppogIIm4k1hh+kxmqsqVOsN9lLqbaUKsTeCQiJ+AKFtaQS68Nk286WzCo/3eJRplbQ9Jf5/BW3UTXSqf5ey0ENI2xi3qXxTyPpEXDamktrf702/xsGy0t3v4PXqFmxnIONvEAAAAASUVORK5CYII=";
const PUNTOS = [
  {k:"etiqueta",   e:"🏷️", l:"Prendas con etiqueta",                 inf:"Prendas sin etiqueta"},
  {k:"estanterias",e:"👕", l:"Estanterías sin ropa detrás",          inf:"Ropa detrás de estanterías"},
  {k:"pedidos",    e:"📦", l:"Pedidos retirados a tiempo",           inf:"Pedidos sin retirar"},
  {k:"aviso",      e:"📢", l:"Palermo avisa pedidos pendientes",     inf:"Pedidos no avisados por Palermo"},
  {k:"limpieza",   e:"🧹", l:"Limpieza",                             inf:"Desorden / limpieza"},
  {k:"deposito",   e:"🏭", l:"Depósito ordenado (todo en su lugar)", inf:"Depósito: cosas fuera de lugar"},
  {k:"otros",      e:"⚠️", l:"Otros",                                inf:"Otros", opcional:true}
];
/* 3.9 · Ítems nuevos: se evalúan con su propia tarjeta y cuentan en el promedio, las infracciones y los KPIs. */
const PUNTOS_EXTRA = [
  {k:"perchero", e:"🧥", l:"Perchero del showroom de Palermo", inf:"Perchero con problemas"},
  {k:"stock10",  e:"🔢", l:"Control de 10 artículos al azar",  inf:"Artículos con diferencia de stock"}
];
const PUNTOS_ALL = PUNTOS.concat(PUNTOS_EXTRA);
const ETIQ = {1:"Muy mal",2:"Mal",3:"Regular",4:"Bien",5:"Excelente"};
const EMO  = {1:"❌",2:"🔴",3:"🟡",4:"🟢",5:"⭐"};
const REMO = {Excelente:"✅",Advertencia:"⚠️",Reclamo:"❌"};
const DEF = { promExc:4.5, promAdv:3, maxInf:3, diasMax:7, mExc:"", mAdv:"", mRec:"" };
const LIBS = {
  xlsx:[["https://cdn.jsdelivr.net/npm/exceljs@4.4.0/dist/exceljs.min.js","sha384-Pqp51FUN2/qzfxZxBCtF0stpc9ONI6MYZpVqmo8m20SoaQCzf+arZvACkLkirlPz"]],
  pdf:[["https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js","sha384-JcnsjUPPylna1s1fvi1u12X5qjY5OL56iySh75FdtrwhO/SWXgMjoVqcKyIIWOLk"],["https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.2/jspdf.plugin.autotable.min.js","sha384-fCAW/rDWORTbQXSiB7mOg0QtQ5c+r0f544y6XoKjuVva0nMBlCpNUjiFeG5iMdS3"]]
};
/* ===== Hey Blackk · Palermo — app v3 =====
   Seguridad: no hay claves en el navegador; cada operación se valida en el servidor con la sesión del usuario.
   Los datos nunca se insertan como HTML: todo el DOM se arma con textContent (función el). */
const $ = id => document.getElementById(id);
const BACKEND = String((window.HB_CONFIG||{}).BACKEND_URL||"").trim();
const BACKEND_OK = /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(BACKEND);
const S = { token:null, user:null, perms:[], params:{...DEF}, lista:[], fotoCache:{}, form:null, fotos:[], openRow:null, view:null, nav:0, acciones:[], elevTs:0, resumen:undefined, resumenTs:0,
  politica:{inactividadSeg:1800, maximoSeg:36000}, persistente:false, ultimaAct:0, ultimoApi:0 };
/* Sesión (3.2): la de jefes/administración se guarda en el teléfono (sobrevive a cerrar la app) y vence por inactividad,
   igual que en el servidor, que es quien manda: cada llamada se valida allá. La del personal que ficha es efímera (pestaña). */
const SESSION_KEY = "hb3_t", USER_KEY = "hb3_u", ACT_KEY = "hb3_a";
/* Tope de espera: lecturas 40 s; escrituras 150 s (una auditoría con 12 fotos en 3G puede tardar más de un minuto en subir
   y cortarla antes de tiempo haría que la persona la reenvíe por duplicado). */
const TOPE_MS = { lectura: 40000, escritura: 150000 };
/* Lecturas: si la red falla o el servidor no responde, se reintentan una vez solas (no duplican nada). */
const LECTURAS = new Set(["trelloPanel","descargaTrelloIngreso","canjesPanel","ingresosTalleres","descargaCanjes","descargaCanales","auditoriaSorteo10","estado","inicio","yo","miJornada","misIngresos","listarPersonal","listarIngresos","fotoIngreso","fotoCorreccion","actualizarTodoEstado","getRegistro","getFoto","hojaUrl","listarAcciones","getCierre","getKPIs","listarHistorial","verificarHistorial","listarNovedades","getConfig","getParams","getFeriados","misVacaciones","listarVacaciones","verificarUbicacion","resumenHoras","panelFichajesHoy","listarSucursales","misSolicitudes","probarUbicacion","previaBorrado","panoramaRRHH","clientesPedidos","produccionPanel","permisosJefes","descargaControl","detalleTaller","vozNeural","contratoSugerido","finanzasPanel","descargaFinanzas","descargaParaTemplete","descargaCyber","verCertificado"]);
/* Operaciones que el servidor exige confirmar con el PIN (vale 5 min): se pide antes de llamar para ahorrar un viaje. */
const SENSIBLES = new Set(["conectarTrello","trelloAceptarLectura","trelloConfirmar","detalleControl","cobranzasValidar","cobranzaMarcar","conectarContabilium","altaEmpleado","bajaEmpleado","reactivarEmpleado","resetPin","cambiarRol","cerrarSesionesDe","resolverCorreccion","exportarIngresos","eliminarAuditoria","vaciarRegistro","setConfig","setParams","agregarExcepcion","quitarExcepcion","guardarSucursal","exportarHoras","corregirFichaje","cargarFichajeJefe","borrarFichajes","borrarFichaje","setUmbralesRRHH","setPermisoJefe","setTipoCliente","anularAutocorreccion"]);
const ELEV_VIGENCIA_MS = 4.5*60*1000;
const espera = ms => new Promise(r=>setTimeout(r,ms));

async function api(fn, ...args){
  if (!BACKEND_OK) throw new Error("La app todavía no está conectada al servidor.");
  const lectura = LECTURAS.has(fn), intentos = lectura ? 2 : 1;
  for (let i=1;; i++){
    const ctl = new AbortController(), tm = setTimeout(()=>ctl.abort(), lectura ? TOPE_MS.lectura : TOPE_MS.escritura);
    let r;
    try{ r = await fetch(BACKEND, {method:"POST", headers:{"Content-Type":"text/plain;charset=utf-8"}, body:JSON.stringify({fn,args}), redirect:"follow", credentials:"omit", cache:"no-store", signal:ctl.signal}); }
    catch(e){ clearTimeout(tm); if (i<intentos){ await espera(700*i); continue; }
      throw new Error(ctl.signal.aborted ? "El servidor tardó demasiado en responder. Probá de nuevo." : "Sin conexión. Revisá internet y probá de nuevo."); }
    clearTimeout(tm);
    let j; try{ j = await r.json(); }catch(e){ if (i<intentos){ await espera(700*i); continue; } throw new Error("El servidor no respondió bien. Probá de nuevo en un momento."); }
    if (!j || !j.ok) throw new Error((j && j.error) || "Error del servidor.");
    redOk();
    return j.data;
  }
}
const esAuth = e => /^AUTH$/.test(e && e.message);
const esPerm = e => /^PERM$/.test(e && e.message);
const msgErr = e => esAuth(e) ? "La sesión venció. Volvé a ingresar." : esPerm(e) ? "No tenés permiso para esta acción." :
  (e && e.message ? e.message.replace(/^Exception:\s*/,"") : "Error inesperado.");
/** Llamada con sesión de staff. Las operaciones sensibles piden el PIN antes (si no se confirmó hace poco); si el servidor igual lo exige, se pide y se reintenta una vez. */
async function apiS(fn, ...args){
  if (SENSIBLES.has(fn) && Date.now()-S.elevTs > ELEV_VIGENCIA_MS) await pedirPin();
  try { const r = await api(fn, S.token, ...args); S.ultimoApi=Date.now(); return r; }
  catch(e){
    if (esAuth(e)) { sesionVencida(); throw e; }
    if (e.message === "ELEV") { S.elevTs=0; await pedirPin(); return await api(fn, S.token, ...args); }
    throw e;
  }
}
/* Aviso de conexión: sin internet o sin respuesta del servidor. */
function redAviso(t){ const b=$("netbar"); if (!b) return; b.textContent=t; b.hidden=false; }
function redOk(){ const b=$("netbar"); if (b && !b.hidden && navigator.onLine!==false) b.hidden=true; }
addEventListener("offline", ()=>redAviso("📵 Sin conexión a internet. Lo que hagas no se va a guardar hasta que vuelva."));
addEventListener("online", ()=>{ const b=$("netbar"); if (b) b.hidden=true; });

function el(tag, attrs, ...kids){
  const e = document.createElement(tag);
  if (attrs) for (const [k,v] of Object.entries(attrs)){
    if (v==null || v===false) continue;
    if (k==="class") e.className=v; else if (k==="text") e.textContent=v;
    else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
    else e.setAttribute(k, v===true?"":v);
  }
  for (const c of kids.flat()) if (c!=null && c!==false) e.append(c.nodeType?c:document.createTextNode(String(c)));
  return e;
}
const toast = t => { const x=$("toast"); x.textContent=t; x.hidden=false; clearTimeout(toast._t); toast._t=setTimeout(()=>x.hidden=true,3600); };
/* Fechas en hora local del teléfono (nunca UTC, para no correrse un día de noche). */
const fechaLocal = d => { const x=new Date(d); x.setMinutes(x.getMinutes()-x.getTimezoneOffset()); return x.toISOString().slice(0,10); };
const hoy = () => fechaLocal(new Date());
const diasAtras = n => { const d=new Date(); d.setDate(d.getDate()-n); return fechaLocal(d); };
/* Fecha y hora siempre en 24 h y en hora de Buenos Aires (sin "a. m./p. m." ambiguos). */
const fechaHora = d => new Date(d).toLocaleString("es-AR",{timeZone:"America/Argentina/Buenos_Aires",hour12:false,day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"});
const fmtF = s => s ? String(s).slice(0,10).split("-").reverse().join("/") : "";
const fmt1 = n => (n==null||isNaN(n)) ? "–" : Number(n).toFixed(1).replace(".",",");
const pct = n => (n==null||isNaN(n)) ? "–" : Math.round(n*100)+"%";
const money = n => (n==null||isNaN(n)) ? "–" : "$ " + Math.round(n).toLocaleString("es-AR");
const moneyK = n => (n==null||isNaN(n)) ? "–" : Math.abs(n)>=1e6 ? "$ "+(n/1e6).toFixed(2).replace(".",",")+" M" : money(n);
const sign = n => n==null ? "–" : (n>0?"+":"")+String(n).replace(".",",")+"%";
const horas = m => m==null ? "–" : Math.floor(m/60)+" h "+String(m%60).padStart(2,"0")+" min";
const lsGet = k => { try { return JSON.parse(localStorage.getItem(k)); } catch(e){ return null; } };
const lsSet = (k,v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} };
const ssGet = k => { try { return sessionStorage.getItem(k); } catch(e){ return null; } };
const ssSet = (k,v) => { try { v==null?sessionStorage.removeItem(k):sessionStorage.setItem(k,v); } catch(e){} };
const okImg = src => /^data:image\/(jpeg|png);base64,[A-Za-z0-9+/=]+$/.test(String(src||""));
function resAud(prom, p=S.params){ if (prom==null) return null; return prom>=p.promExc?"Excelente":prom>=p.promAdv?"Advertencia":"Reclamo"; }
function resChk(tot, p=S.params){ return tot===0?"Excelente":tot<=p.maxInf?"Advertencia":"Reclamo"; }
const cls = r => r==="Excelente"?"ok":r==="Advertencia"?"warn":r==="Reclamo"?"bad":"";
const scChip = v => el("span",{class:"sc",style:v?`background:var(--s${v}bg);color:var(--s${v})`:null,text:v??"–"});
const tiene = p => (p!=="vacaciones" || VAC_ON) && S.perms.includes(p);
/** 3.9zz4 · Vacaciones (sección, avisos, saldos y todo lo relacionado): solo María. */
/** 3.9zz40 · Vacaciones apagado para todos (pedido de María, 30/12). Para volver a usarlo: VAC_ON = true. Los pedidos ya cargados quedan guardados. */
const VAC_ON = false;
const esMaria40 = () => !!(S.user && /^maria$/i.test(String(S.user.legajo||"")));
const vacOK = () => VAC_ON && esMaria40();
/** El resumen del día llega con los pedidos de vacaciones: con el módulo apagado se sacan, también del contador de pendientes. */
function sinVac40(R){ if (!VAC_ON && R && R.vacaciones){ R.pendientesTotal = Math.max(0, (R.pendientesTotal||0) - (R.vacaciones.pendientes||0)); delete R.vacaciones; } return R; }
function spinBtn(b, txt){ b.disabled=true; b.dataset.t=b.textContent; b.textContent=""; b.append(el("span",{class:"spin"})," "+(txt||"Procesando…")); }
function unspin(b){ b.disabled=false; if (b.dataset.t) b.textContent=b.dataset.t; }

/* ----- Ventanas modales (PIN de confirmación, foto ampliada, confirmaciones) ----- */
function modal(contenido, {cerrable=true}={}){
  const back = el("div",{class:"modal",role:"dialog","aria-modal":"true"});
  const box = el("div",{class:"modal-box"}, contenido);
  const cerrar = () => { back.remove(); document.removeEventListener("keydown", esc); };
  const esc = e => { if (e.key==="Escape" && cerrable) cerrar(); };
  if (cerrable) back.addEventListener("click", e=>{ if (e.target===back) cerrar(); });
  document.addEventListener("keydown", esc);
  back.append(box); document.body.append(back);
  return { cerrar, box };
}
function verFoto(src, titulo){
  const m = modal(el("div",{class:"lightbox"}, el("img",{src,alt:titulo||"Foto"}), el("div",{class:"row"}, el("span",{class:"lead",style:"margin:0",text:titulo||""}), el("span",{class:"spacer"}), el("button",{class:"btn",type:"button",text:"Cerrar",onclick:()=>m.cerrar()}))));
}
function pedirPin(){
  return new Promise((resolve, reject)=>{
    const inp = el("input",{type:"password",inputmode:"numeric",autocomplete:"current-password",maxlength:"6",placeholder:"Tu PIN","aria-label":"Tu PIN"});
    const err = el("div",{class:"notice bad",hidden:true});
    const ok = el("button",{class:"btn primary",type:"submit",text:"Confirmar"});
    const f = el("form",{class:"grid",onsubmit:async e=>{ e.preventDefault(); err.hidden=true; spinBtn(ok,"Verificando…");
        try{ await api("reauth", S.token, inp.value); S.elevTs=Date.now(); m.cerrar(); resolve(true); }
        catch(x){ unspin(ok); err.textContent=msgErr(x); err.hidden=false; if (esAuth(x)) { m.cerrar(); sesionVencida(); reject(x); } } }},
      el("div",{class:"lockicon",text:"🔐"}), el("h2",{text:"Confirmá con tu PIN"}),
      el("p",{class:"lead",text:"Es una operación sensible: por seguridad volvé a ingresar tu PIN. Vale por 5 minutos."}), inp, err,
      el("div",{class:"row"}, ok, el("button",{class:"btn",type:"button",text:"Cancelar",onclick:()=>{ m.cerrar(); reject(new Error("Operación cancelada.")); }})));
    const m = modal(f,{cerrable:false}); setTimeout(()=>inp.focus(),50);
  });
}
function confirmar(texto, boton="Confirmar", peligro=false){
  return new Promise(res=>{
    const m = modal(el("div",{class:"grid"}, el("p",{style:"margin:0;font-size:16px",text:texto}),
      el("div",{class:"row"}, el("button",{class:"btn "+(peligro?"danger":"primary"),type:"button",text:boton,onclick:()=>{m.cerrar();res(true);}}),
        el("button",{class:"btn",type:"button",text:"Cancelar",onclick:()=>{m.cerrar();res(false);}}))));
  });
}

/* ----- Fotos: compresión en el teléfono antes de enviar ----- */
async function aDataURL(file, max=1280){
  let img=null;
  if (window.createImageBitmap) img = await createImageBitmap(file).catch(()=>null);
  if (!img) img = await new Promise(res=>{ const u=URL.createObjectURL(file), i=new Image(); i.onload=()=>res(i); i.onerror=()=>res(null); i.src=u; });
  if (!img || !img.width) throw new Error("formato");
  const k=Math.min(1,max/Math.max(img.width,img.height));
  const c=document.createElement("canvas"); c.width=Math.round(img.width*k); c.height=Math.round(img.height*k);
  c.getContext("2d").drawImage(img,0,0,c.width,c.height);
  return c.toDataURL("image/jpeg",0.8);
}
/* Abre la cámara (o la galería). Resuelve con la foto comprimida, o null si la persona cancela
   (evento "cancel" del navegador; como respaldo, al volver el foco a la página sin archivo elegido). */
function elegirFoto(camaraFrontal){
  return new Promise((res)=>{
    const i = el("input",{type:"file",accept:"image/*",style:"position:fixed;left:-9999px"});
    if (camaraFrontal) i.setAttribute("capture","user"); else i.setAttribute("capture","environment");
    let elegido=false, listo=false;
    const fin = v => { if (listo) return; listo=true; i.remove(); removeEventListener("focus", alVolver); res(v); };
    const alVolver = () => setTimeout(()=>{ if (!elegido) fin(null); }, 4000);
    i.addEventListener("change", async ()=>{ const f=i.files[0]; if(!f) return fin(null); elegido=true;
      try{ fin(await aDataURL(f)); }catch(x){ toast("No se pudo leer la foto. Probá de nuevo."); fin(null); } });
    i.addEventListener("cancel", ()=>fin(null));
    if (!("oncancel" in i)) addEventListener("focus", alVolver);   // respaldo solo para navegadores sin evento "cancel"
    document.body.append(i); i.click();
  });
}
/* 3.9zz10 · Foto EN VIVO para fichar: abre la cámara dentro de la app y saca la foto ahí (no deja elegir una imagen guardada).
   La foto lleva la fecha y hora impresas. En una computadora sin cámara no se puede fichar: se ficha desde el celular. */
/* Safari puede agregar un bloque EXIF (APP1) técnico a la JPEG del canvas: se quita para que el servidor no la confunda con una foto de galería. */
function sinApp1(durl){ try{ const b = atob(String(durl).split(",")[1]); let o = b.slice(0,2), i = 2;
  while (i+4 <= b.length && b.charCodeAt(i)===0xFF){ const m = b.charCodeAt(i+1); if (m===0xDA) break; const len = (b.charCodeAt(i+2)<<8) | b.charCodeAt(i+3); if (len < 2) break; if (m!==0xE1) o += b.slice(i, i+2+len); i += 2+len; }
  return "data:image/jpeg;base64," + btoa(o + b.slice(i)); }catch(e){ return durl; } }
function fotoEnVivo(){
  return new Promise(async res=>{
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia){ toast("Este equipo no deja usar la cámara desde la app. Fichá desde tu celular."); return res(null); }
    let st; try{ st = await navigator.mediaDevices.getUserMedia({video:{facingMode:"user",width:{ideal:960},height:{ideal:1280}},audio:false}); }
    catch(e){ toast(e && e.name==="NotAllowedError" ? "Permití la cámara para poder fichar (tocá el candado junto a la dirección → Cámara → Permitir)." : "No se encontró una cámara en este equipo. Fichá desde tu celular."); return res(null); }
    const v = el("video",{style:"width:min(420px,90vw);max-height:62vh;border-radius:14px;background:#000;transform:scaleX(-1)"});
    v.autoplay = true; v.muted = true; v.playsInline = true; v.setAttribute("playsinline",""); v.srcObject = st;
    const sacar = el("button",{class:"btn primary big-btn",type:"button",text:"📸 Sacar la foto"});
    let ov = null; const fin = x=>{ try{ st.getTracks().forEach(t=>t.stop()); }catch(e){} if (ov) ov.remove(); res(x); };
    ov = el("div",{role:"dialog","aria-label":"Cámara",style:"position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.9);display:grid;place-items:center;align-content:center;gap:14px;padding:16px"},
      el("p",{style:"color:#fff;margin:0;font-weight:700",text:"Mirá a la cámara"}), v,
      el("div",{class:"row",style:"justify-content:center;gap:10px"}, sacar, el("button",{class:"btn",type:"button",text:"Cancelar",onclick:()=>fin(null)})));
    document.body.append(ov); try{ await v.play(); }catch(e){}
    sacar.onclick = ()=>{ const w = v.videoWidth, h = v.videoHeight; if (!w || !h) return toast("La cámara todavía está arrancando: esperá un segundo.");
      const k = Math.min(1, 960/Math.max(w,h)), c = document.createElement("canvas"); c.width = Math.round(w*k); c.height = Math.round(h*k);
      const x = c.getContext("2d"); x.translate(c.width,0); x.scale(-1,1); x.drawImage(v,0,0,c.width,c.height); x.setTransform(1,0,0,1,0,0);
      const fs = Math.max(14, Math.round(c.width/24)), t = new Date().toLocaleString("es-AR",{timeZone:"America/Argentina/Buenos_Aires"});
      x.fillStyle = "rgba(0,0,0,.55)"; x.fillRect(0, c.height-fs*1.8, c.width, fs*1.8); x.fillStyle = "#fff"; x.font = fs+"px sans-serif"; x.fillText("Hey Blackk · "+t, Math.round(fs/2), c.height-Math.round(fs*0.6));
      fin(sinApp1(c.toDataURL("image/jpeg", 0.82))); };
  });
}
/* 3.5 · Ubicación. IMPORTANTE: se llama de forma SINCRÓNICA dentro del toque del botón (gesto de la persona), antes de cualquier await,
   para que Chrome muestre el pedido de permiso. Errores separados: 1 = permiso denegado, 2 = no disponible / GPS apagado, 3 = tiempo agotado. */
function ubicacion(){
  return new Promise(res=>{
    const amb = entornoGeo();
    if (!amb.seguro) return res({error:"inseguro", amb});
    if (!navigator.geolocation) return res({error:"no_soportado", amb});
    let listo=false; const fin=v=>{ if(!listo){ listo=true; clearTimeout(t); res(v); } };
    const t = setTimeout(()=>fin({error:"tiempo_agotado", codigo:3, amb}), 16500);   // respaldo por si el navegador nunca responde
    try{
      navigator.geolocation.getCurrentPosition(p=>{ lsSet("hb36_geo_ok",1); fin({lat:p.coords.latitude,lng:p.coords.longitude,acc:p.coords.accuracy}); },
        e=>fin({error: e.code===1?"sin_permiso":e.code===3?"tiempo_agotado":"no_disponible", codigo:e.code, amb}),
        {enableHighAccuracy:true, timeout:15000, maximumAge:0});
    }catch(x){ fin({error:"no_disponible", codigo:2, amb}); }
  });
}
/* Diagnóstico del entorno: página segura (https), dentro de un iframe, navegador interno de otra app (WebView de Instagram, Facebook, WhatsApp…). */
function entornoGeo(){
  const ua = navigator.userAgent || "";
  let iframe = false; try{ iframe = window.self !== window.top; }catch(e){ iframe = true; }
  const webview = /; wv\)|FBAN|FBAV|FB_IAB|Instagram|Line\/|WhatsApp|Twitter|TikTok|musical_ly|Snapchat|GSA\//.test(ua);
  return { seguro: window.isSecureContext !== false, iframe, webview, android: /android/i.test(ua), ios: /iphone|ipad|ipod/i.test(ua) };
}
/** Estado del permiso de ubicación ("granted" | "prompt" | "denied" | null si el navegador no lo informa). Solo para diagnóstico. */
async function estadoPermisoGeo(){
  try{ if (!navigator.permissions || !navigator.permissions.query) return null; const r = await navigator.permissions.query({name:"geolocation"}); return r.state || null; }catch(e){ return null; }
}
/* Miniatura de una foto privada: se pide al servidor con la sesión y se muestra; si falla, se informa. */
function miniFoto(fn, id, titulo){
  const slot = el("button",{class:"foto",type:"button","aria-label":"Ver foto: "+(titulo||""),style:"display:grid;place-items:center;padding:0;cursor:zoom-in"}, el("span",{class:"spin"}));
  const poner = src => { slot.textContent=""; slot.append(el("img",{src,alt:titulo||"Evidencia"})); slot.onclick=()=>verFoto(src,titulo); };
  const k = fn+":"+id;
  if (S.fotoCache[k]) poner(S.fotoCache[k]);
  else apiS(fn, id).then(src=>{ if(!okImg(src)) throw 0; S.fotoCache[k]=src; poner(src); })
    .catch(()=>{ slot.textContent=""; slot.classList.add("foto-err"); slot.append(el("span",{text:"⚠️ No se pudo cargar"})); slot.disabled=true; });
  return slot;
}
/* ===================== Navegación ===================== */
function ir(id){ if (location.hash !== "#/"+id) location.hash = "#/"+id; else route(); }
/* Cambio de pantalla con transición suave (View Transitions, si el navegador la tiene y no se pidió reducir el movimiento). */
const sinMovimiento = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
function route(){
  const id = (location.hash.match(/^#\/([a-z]+)/)||[])[1] || "home";
  const cambio = S.view !== id;
  const pintar = () => pintarVista(id);
  if (cambio && document.startViewTransition && !sinMovimiento()){
    // La pantalla se pinta dentro de la transición; si el navegador la cancela antes de pintar (cambio de tamaño, teclado), se pinta igual.
    const n = ++S.nav; let pintado=false;
    const pintarUna = ()=>{ if (!pintado && S.nav===n){ pintado=true; pintar(); } };
    const foco = ()=>{ pintarUna(); const h=$("main").querySelector("h1"); if (h && !h.hasAttribute("tabindex")) h.setAttribute("tabindex","-1"); if (h) h.focus({preventScroll:true}); };
    try{ const t = document.startViewTransition(pintarUna); t.ready.catch(()=>{}); t.updateCallbackDone.catch(()=>{}); t.finished.then(foco, foco); }
    catch(e){ pintarUna(); }
    setTimeout(pintarUna, 400);
  } else { ++S.nav; pintar(); }
}
function pintarVista(id){
  if (S.view !== id) VOZ.detener();   // 3.6: al cambiar de sección se corta el audio anterior
  S.view = id; window.scrollTo(0,0);
  $("nav-home").hidden = id==="home";
  $("btn-salir").hidden = id==="home" || !S.user;   // en el panel, "Cerrar sesión" está en la fila de sesión
  if (id==="home") return renderHome();
  document.body.classList.remove("is-home");
  if (id==="acceso") return vAcceso($("main"));
  if (id==="vacaciones" && !VAC_ON) return ir("home");   // 3.9zz41
  const m = modDe(id); if (!m) return ir("home");
  const main=$("main"); main.textContent="";
  main.append(el("div",{class:"modhead",style:`--mc:${m.c}`}, el("span",{class:"mod-ico"}, icono(m.id,24)), el("div",{}, el("h1",{text:m.t}), el("p",{class:"lead",text:m.d}))));
  if (id==="empleados") return vEmpleados(main);
  if (id==="otros") return vOtros(main);
  if (!S.user) return loginCard(main, "Ingresá con tu usuario y PIN para abrir este módulo.");
  if (!puedeVer(m) || (id==="vacaciones" && !vacOK())) return main.append(el("div",{class:"card empty",text:"🔒 Tu usuario no tiene permiso para este módulo. Si lo necesitás, pedíselo a un administrador."}));
  const V = {ingresos:vIngresos, auditoria:vAuditoria, kpi:vKPI, historial:vHistorial, cierre:vCierre, rrhh:vRRHH, config:vConfig, vacaciones:vVacaciones, clientes:vClientes, canjes:vCanjes, produccion:vIngresosTaller, finanzas:vFinanzas, ventasstock:vVentasStock}[id];
  V(main);
}
addEventListener("hashchange", route);
/* Regiones desplazables (tablas y gráficos anchos): accesibles con teclado. */
new MutationObserver(()=>{ document.querySelectorAll("#main .tablewrap:not([tabindex]), #main .hscroll:not([tabindex])").forEach(x=>{ x.tabIndex=0; x.setAttribute("role","region"); if (!x.getAttribute("aria-label")) x.setAttribute("aria-label", x.classList.contains("hscroll") ? "Gráfico desplazable" : "Tabla desplazable"); }); }).observe($("main"),{childList:true,subtree:true});

/* ----- Sesión de staff -----
   Jefes/administración: la sesión queda guardada en el teléfono y se cierra sola tras `politica.inactividadSeg` sin actividad
   (el servidor aplica la misma regla y además un máximo absoluto). Personal que entra a un módulo: sesión efímera de la pestaña. */
const rolTxt = u => u.rol==="admin"?"Administración":u.rol==="responsable"?"Jefe/Responsable":"Empleado";
const limInact = () => (S.politica.inactividadSeg||1800)*1000;
function sesGuardar(t, datos){
  if (S.persistente){ lsSet(SESSION_KEY,t); lsSet(USER_KEY,datos); lsSet(ACT_KEY,Date.now()); ssSet(SESSION_KEY,null); ssSet(USER_KEY,null); }
  else { ssSet(SESSION_KEY,t); ssSet(USER_KEY,JSON.stringify(datos)); sesBorrarLocal(); }
}
function sesBorrarLocal(){ [SESSION_KEY,USER_KEY,ACT_KEY].forEach(k=>{ try{ localStorage.removeItem(k); }catch(e){} }); }
function sesLeer(){
  const lt = lsGet(SESSION_KEY);
  if (lt) return { t:lt, datos:lsGet(USER_KEY), act:Number(lsGet(ACT_KEY))||0, persistente:true };
  const st = ssGet(SESSION_KEY);
  return st ? { t:st, datos:lsParse(ssGet(USER_KEY)), act:Date.now(), persistente:false } : null;
}
function setUser(r){
  S.token=r.token; S.user=r.user; S.perms=r.user.permisos||[]; S.params={...DEF,...(r.params||{})};
  if (r.politica) S.politica=r.politica;
  if (r.elev) S.elevTs=Date.now();
  S.persistente = r.user.rol!=="empleado" || (r.user.permisos||[]).length>0; S.ultimoApi=Date.now();
  sesGuardar(r.token, {user:r.user, params:S.params, politica:S.politica});
  $("who").textContent = `${r.user.nombre} · ${rolTxt(r.user)}`;
  $("btn-salir").hidden = S.view==="home"; bumpIdle();
}
function limpiarSesion(){
  S.token=null; S.user=null; S.perms=[]; S.lista=[]; S.fotoCache={}; S.acciones=[]; S.elevTs=0; S.resumen=undefined; S.resumenTs=0; S.persistente=false;
  ssSet(SESSION_KEY,null); ssSet(USER_KEY,null); ssSet(RESUMEN_KEY,null); sesBorrarLocal(); $("who").textContent=""; $("btn-salir").hidden=true; clearTimeout(idleT);
}
function salir(msg){
  if (S.token) api("logout",S.token).catch(()=>{});
  limpiarSesion();
  if (msg) toast(msg); ir("home");
}
/* Sesión vencida: se limpia y se vuelve a pedir usuario y PIN en el mismo módulo (sin mandar al inicio). */
function sesionVencida(){ limpiarSesion(); toast("La sesión venció. Volvé a ingresar."); route(); }
let idleT=null;
/* Actividad: reinicia el vencimiento local, lo persiste (como mucho cada 30 s) y, si hace rato que no hay llamadas,
   avisa al servidor que la sesión sigue en uso (así la renovación es la misma de los dos lados). */
function bumpIdle(){
  if (!S.token) return;
  const ahora=Date.now(); S.ultimaAct=ahora;
  if (S.persistente && ahora-(bumpIdle._g||0) > 30000){ bumpIdle._g=ahora; lsSet(ACT_KEY, ahora); }
  clearTimeout(idleT); idleT=setTimeout(()=>salir("🔒 Sesión cerrada por inactividad"), limInact());
  if (S.perms.length && ahora-S.ultimoApi > 10*60*1000){ S.ultimoApi=ahora; apiS("yo").catch(()=>{}); }
}
["pointerdown","keydown"].forEach(ev=>addEventListener(ev,bumpIdle,{passive:true}));
/* Al volver a la app (el teléfono suspende los temporizadores en segundo plano): si pasó el tiempo de inactividad, se cierra. */
document.addEventListener("visibilitychange", ()=>{ if (document.visibilityState!=="visible" || !S.token) return; if (Date.now()-S.ultimaAct > limInact()) salir("🔒 Sesión cerrada por inactividad"); else bumpIdle(); });

/* Acceso de jefes y administración: usuario y PIN una sola vez; después, el panel y la navegación entre módulos no vuelven a pedirlo. */
function vAcceso(main){
  if (S.user && S.perms.length) return ir("home");
  if (S.user) limpiarSesion();   // una sesión de empleado no sirve para el panel
  main.textContent="";
  main.append(el("div",{class:"modhead",style:"--mc:#334155"}, el("span",{class:"mod-ico"}, icono("acceso",24)), el("div",{}, el("h1",{text:"Jefes y Administración"}), el("p",{class:"lead",text:"Panel de gestión y control"}))));
  const min = Math.round(limInact()/60000);
  loginCard(main, `Ingresá con tu usuario y PIN. La sesión queda abierta mientras usás la app y se cierra sola tras ${min} minutos sin actividad.`,
    ()=>{ if (!S.perms.length) toast("Tu usuario no tiene módulos de gestión. Para fichar, usá «Fichar entrada o salida»."); ir("home"); });
}

function loginCard(main, texto, alEntrar){
  const u = el("input",{type:"text",autocomplete:"username",autocapitalize:"none",spellcheck:"false",placeholder:"Usuario",maxlength:"20","aria-label":"Usuario"});
  const p = el("input",{type:"password",inputmode:"numeric",autocomplete:"current-password",maxlength:"6",placeholder:"PIN","aria-label":"PIN"});
  const err = el("div",{class:"notice bad",hidden:true});
  const b = el("button",{class:"btn primary",type:"submit",text:"Ingresar"});
  main.append(el("form",{class:"card lockcard",onsubmit:async e=>{ e.preventDefault(); err.hidden=true; spinBtn(b,"Verificando…");
      try{ const r = await api("login", u.value.trim(), p.value); p.value=""; setUser(r); if (alEntrar) alEntrar(); else route(); }
      catch(x){ unspin(b); err.textContent=msgErr(x); err.hidden=false; p.value=""; p.focus(); } }},
    el("div",{class:"lockicon",text:"🔐"}), el("h2",{text:"Ingresá"}), el("p",{class:"lead",text:texto}),
    el("div",{class:"grid"}, u, p, err, b)));
  setTimeout(()=>u.focus(),60);
}

/* ----- Arranque -----
   La pantalla se dibuja al instante (si había sesión guardada, ya con el usuario) y una sola llamada al servidor
   confirma la instalación y la sesión en segundo plano. Si la sesión venció, se avisa y se vuelve a pedir el PIN. */
function fuente(){ const l=document.createElement("link"); l.rel="stylesheet"; l.href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@500;600&display=swap"; document.head.append(l); }
function iniciar(){
  $("btn-salir").addEventListener("click",()=>salir("Sesión cerrada"));
  $("nav-home").addEventListener("click",()=>ir("home"));
  fuente();
  if (!BACKEND_OK){ $("main").textContent=""; $("main").append(el("div",{class:"card notice bad",text:"Falta conectar el servidor (config.js)."})); return; }
  const ses = sesLeer(), g = ses && ses.datos;
  if (g && g.user){
    if (g.politica) S.politica=g.politica;
    if (ses.persistente && Date.now()-ses.act > limInact()){ api("logout", ses.t).catch(()=>{}); limpiarSesion(); }   // venció por inactividad con la app cerrada
    else { S.token=ses.t; S.user=g.user; S.perms=g.user.permisos||[]; S.params={...DEF,...(g.params||{})}; S.persistente=ses.persistente; S.ultimoApi=Date.now();
      $("who").textContent = `${S.user.nombre} · ${rolTxt(S.user)}`; $("btn-salir").hidden=false; bumpIdle(); }
  }
  route();
  conectar(S.token);
}
const lsParse = s => { try { return JSON.parse(s); } catch(e){ return null; } };
async function conectar(t){
  let est;
  try{ est = await api("inicio", t||null); }
  catch(e){ redAviso("⚠️ Sin conexión con el servidor: "+msgErr(e)+" "); $("netbar").append(el("button",{class:"btn sm",type:"button",text:"Reintentar",onclick:()=>{ $("netbar").hidden=true; conectar(S.token); }})); return; }
  if (!est || typeof est!=="object"){ redAviso("⚠️ El servidor no respondió bien. "); $("netbar").append(el("button",{class:"btn sm",type:"button",text:"Reintentar",onclick:()=>{ $("netbar").hidden=true; conectar(S.token); }})); return; }
  if (est.politica && !S.user) S.politica=est.politica;
  if (!est.usuarios){ limpiarSesion(); return vBootstrap(est); }
  if (t){
    if (est.sesion) setUser({token:t, user:est.sesion.user, params:est.sesion.params, elev:est.sesion.elev, politica:est.sesion.politica});
    else { const habia = !!S.user; limpiarSesion(); if (habia){ toast("La sesión venció. Volvé a ingresar."); return route(); } }
  }
  if (S.view==="home") renderHome();
}
function vBootstrap(est){
  const main=$("main"); main.textContent="";
  const cred = el("input",{type:"password",autocomplete:"off",placeholder: est.legado ? "Clave de jefes actual" : "Código de instalación","aria-label":"Credencial"});
  const n = el("input",{type:"text",placeholder:"Tu nombre y apellido",maxlength:"60"}), u = el("input",{type:"text",placeholder:"Usuario (ej.: maria)",maxlength:"20",autocapitalize:"none"});
  const p = el("input",{type:"password",inputmode:"numeric",maxlength:"6",placeholder:"PIN de 6 números"}), p2 = el("input",{type:"password",inputmode:"numeric",maxlength:"6",placeholder:"Repetí el PIN"});
  const err = el("div",{class:"notice bad",hidden:true}), b = el("button",{class:"btn primary",type:"submit",text:"Crear administrador"});
  main.append(el("form",{class:"card lockcard",onsubmit:async e=>{ e.preventDefault(); err.hidden=true;
      if (p.value!==p2.value){ err.textContent="Los PIN no coinciden."; err.hidden=false; return; }
      spinBtn(b,"Creando…");
      try{ await api("bootstrapAdmin", cred.value, {nombre:n.value, legajo:u.value, pin:p.value}); const r=await api("login",u.value,p.value); setUser(r); toast("✅ Administrador creado. Las claves compartidas anteriores quedaron retiradas."); location.hash="#/empleados/personal"; }
      catch(x){ unspin(b); err.textContent=msgErr(x); err.hidden=false; } }},
    el("div",{class:"lockicon",text:"🛠️"}), el("h2",{text:"Actualización a usuarios individuales"}),
    el("p",{class:"lead",text: est.legado ? "Desde ahora cada persona entra con su usuario y PIN. Confirmá con la clave de jefes actual y creá tu usuario de administración. Las auditorías existentes se conservan." : "Ingresá el código de instalación y creá el primer usuario de administración."}),
    el("div",{class:"grid"}, cred, n, u, p, p2, err, b)));
}
/* ===================== Panel inicial =====================
   Una tira "Hoy" con datos reales del día, la acción principal (fichar) y las tarjetas de los módulos
   que la persona puede usar, cada una con un dato de estado. Los íconos son trazos SVG (sin emojis).
   El resumen del día llega en segundo plano y actualiza las tarjetas en el lugar (sin redibujar el panel). */
const ICONOS = {
  empleados: '<circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7"/><path d="M18 14c2.2.6 3.5 2.6 3.5 6"/>',
  personal: '<circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7"/><path d="M18 14c2.2.6 3.5 2.6 3.5 6"/>',
  ingresos: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  auditoria: '<rect x="5" y="4" width="14" height="17" rx="2.5"/><path d="M9 4V3h6v2"/><path d="m8.5 13 2.5 2.5 4.5-5"/>',
  kpi: '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
  historial: '<path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6z"/><path d="m9.5 12.5 2 2 3.5-4"/>',
  cierre: '<rect x="3" y="6" width="18" height="12" rx="2.5"/><circle cx="12" cy="12" r="2.6"/><path d="M6.5 9.5h.01M17.5 14.5h.01"/>',
  rrhh: '<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="12" cy="10" r="2.5"/><path d="M8 17c.8-1.8 2.2-2.7 4-2.7s3.2.9 4 2.7"/>',
  otros: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.8"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.8"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.8"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.8"/>',
  config: '<path d="M4 7h10M18 7h2M4 12h2M10 12h10M4 17h8M16 17h4"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="12" r="2"/><circle cx="14" cy="17" r="2"/>',
  camara: '<path d="M4 8.5h3l1.5-2h7l1.5 2h3v10H4z"/><circle cx="12" cy="13" r="3"/>',
  chevron: '<path d="M9 6l6 6-6 6"/>',
  flecha: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  acceso: '<rect x="3" y="7.5" width="18" height="12.5" rx="2.5"/><path d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5"/><path d="M3 12.5h18"/><path d="M10.5 12.5v2.5h3v-2.5"/>',
  salir: '<path d="M10 4H6.5A2.5 2.5 0 0 0 4 6.5v11A2.5 2.5 0 0 0 6.5 20H10"/><path d="M15 8l4 4-4 4M19 12H9"/>',
  vacaciones: '<path d="M3 20h18"/><path d="M12 20V9"/><path d="M4.5 9.5a7.5 7.5 0 0 1 15 0z"/><path d="M12 2.5V4"/><path d="M12 20c0 0-3 .5-4 2"/>',
  feriado: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 9.5h17"/><path d="M8 3v4M16 3v4"/><path d="m10.5 16 1.5-3 1.5 3M10 15.5h4"/>',
  canjes: '<rect x="3" y="8" width="18" height="13" rx="2"/><path d="M12 8v13M3 12h18"/><path d="M12 8c-2-4-6-4-6-1s4 1 6 1zM12 8c2-4 6-4 6-1s-4 1-6 1z"/>',
  clientes: '<path d="M3 8l9-4 9 4-9 4z"/><path d="M3 8v8l9 4 9-4V8"/><path d="M12 12v8"/>',
  finanzas: '<path d="M4 20V4"/><path d="M4 20h16"/><path d="M8 16v-4M12 16V8M16 16v-6"/><path d="M19 6.5c0-1-1-1.6-2.2-1.6S14.6 5.5 14.6 6.4s1 1.2 2.2 1.4 2.2.6 2.2 1.5-1 1.5-2.2 1.5-2.4-.5-2.4-1.5M16.8 4v1M16.8 10.4v1"/>',
  produccion: '<path d="M4 20V10l5 3V10l5 3V6h6v14z"/><path d="M8 17h2M13 17h2"/>',
  audio: '<path d="M4 10v4h3l4 3.5v-11L7 10z"/><path d="M15 9.5a3.5 3.5 0 0 1 0 5"/><path d="M17.5 7a7 7 0 0 1 0 10"/>'
};
/* Íconos: trazos fijos definidos arriba (no son datos), por eso se cargan con innerHTML sobre un SVG propio. */
function icono(nombre, tam=22){
  const s = document.createElementNS("http://www.w3.org/2000/svg","svg");
  s.setAttribute("viewBox","0 0 24 24"); s.setAttribute("width",tam); s.setAttribute("height",tam); s.setAttribute("aria-hidden","true");
  s.setAttribute("fill","none"); s.setAttribute("stroke","currentColor"); s.setAttribute("stroke-width","1.8"); s.setAttribute("stroke-linecap","round"); s.setAttribute("stroke-linejoin","round");
  s.innerHTML = ICONOS[nombre] || ICONOS.otros;
  return s;
}
const MODULOS = [
  {id:"empleados", t:"Empleados", d:"Fichá tu entrada y salida.", c:"#2563EB", perm:null, g:"equipo"},
  {id:"ingresos",  t:"Fichaje y horas", d:"Quién vino hoy, horas y correcciones.", c:"#0D9488", perm:"ingresos", g:"equipo"},
  {id:"auditoria", t:"Auditoría", d:"Auditar el local, fotos y acciones.", c:"#16A34A", perm:"auditar|auditoria", g:"control"},
  {id:"kpi",       t:"Ventas", d:"Lo que vende cada punto de venta y el top 10 de productos.", c:"#7C3AED", perm:"kpi", g:"ventas"},
  {id:"historial", t:"Historial", d:"Actividad protegida contra cambios.", c:"#475569", perm:"historial", g:"control"},
  {id:"cierre",    t:"Cierre diario", d:"Cierres de caja de los locales.", c:"#EA580C", perm:"cierre", g:"ventas"},
  {id:"rrhh",      t:"Novedades RR. HH.", d:"Llegadas tarde y ausencias.", c:"#DB2777", perm:"rrhh", g:"equipo"},
  {id:"vacaciones",t:"Vacaciones", d:"Solicitudes del equipo.", c:"#0891B2", perm:"vacaciones", g:"equipo"},
  {id:"finanzas",  t:"Administración y Finanzas", d:"Qué plata entró y qué salió. Tu cierre del mes.", c:"#15803D", perm:"finanzas", g:"admin"},
  {id:"clientes",  t:"Clientes y pedidos", d:"Qué pidió cada cliente y qué falta entregar.", c:"#B45309", perm:"clientes", g:"admin"},
  {id:"canjes",    t:"Canjes", d:"Lo que se llevaron las influencers y lo que devolvieron.", c:"#BE185D", perm:"canjes", g:"ventas"},
  {id:"ventasstock",t:"Ventas sin stock · prueba", d:"Solicitudes sin stock y su regularización.", c:"#0F172A", perm:"ventasstock", g:"admin"},
  // 3.9zz37 · Pedido de María (30/12): Producción vuelve como bloque nuevo: la mercadería que entró por taller y por mes (el módulo viejo no)
  {id:"produccion",t:"Producción", d:"La mercadería que entró de cada taller, mes por mes.", c:"#4F46E5", perm:"produccion", g:"produccion"},
  {id:"otros",     t:"Otros", d:"Instalar la app y cambiar tu PIN.", c:"#CA8A04", perm:null, g:"control"},
  {id:"config",    t:"Configuración", d:"Ubicación, objetivos y alertas.", c:"#111113", perm:"config", g:"control"}
];
const PERSONAL = {id:"personal", t:"Personal", d:"Altas, bajas, PIN y permisos.", c:"#2563EB", perm:"personal", g:"equipo", go:()=>{ location.hash="#/empleados/personal"; }};
const modDe = id => MODULOS.find(m=>m.id===id);
const puedeVer = m => m.id==="ventasstock" ? (esMaria40() || tiene("ventasstock")) : (!m.perm || m.perm.split("|").some(tiene));

const saludoHora = () => { const h=new Date().getHours(); return h<12 ? "Buen día" : h<19 ? "Buenas tardes" : "Buenas noches"; };
const fechaLarga = () => { const s=new Date().toLocaleDateString("es-AR",{weekday:"long",day:"numeric",month:"long"}); return s.charAt(0).toUpperCase()+s.slice(1); };
const RESUMEN_KEY = "hb3_r";
const plural = (n, uno, varios) => n===1 ? uno : varios.replace("%", n);

/* Chip de estado de cada tarjeta a partir del resumen del día (R). null = sin dato. */
function chipDe(id, R){
  if (!R) return null;
  const al = t => ({t, alerta:true}), ok = t => ({t});
  if (id==="ingresos" && R.fichadas){
    const pf = (R.manualesPendientes||0) + (R.correccionesPendientes||0);
    if (pf) return {t:plural(pf, "1 pendiente", "% pendientes"), alerta:true, rojo:true};
    if ((R.fichadas.sucursalesIncompletas||[]).length) return al("Sucursal incompleta");
    if (!R.fichadas.abre) return ok("Hoy no abre");
    return ok(`Fichadas ${R.fichadas.entradas}/${R.fichadas.esperadas}`);
  }
  if (id==="personal" && R.personal) return ok(plural(R.personal.activos, "1 persona", "% personas"));
  if (id==="auditoria"){
    if (R.acciones && R.acciones.vencidas) return al(plural(R.acciones.vencidas, "1 acción vencida", "% acciones vencidas"));
    if (R.auditoria) return ok(`${fmtF(R.auditoria.fecha).slice(0,5)}: ${R.auditoria.resultado}`);
  }
  if (id==="kpi" && R.mes){
    if (R.mes.objetivo && R.mes.total) return ok(`${Math.round(R.mes.total/R.mes.objetivo*100)}% del objetivo`);
    if (R.mes.total) return ok("Mes: "+moneyK(R.mes.total));
    if (R.cierre) return ok("Último "+fmtF(R.cierre.fecha).slice(0,5));
  }
  if (id==="cierre" && "diasSinCierre" in R){
    if (R.diasSinCierre) return al(plural(R.diasSinCierre, "1 día sin cierre", "% días sin cierre"));
    return R.cierre ? ok("Al día ("+fmtF(R.cierre.fecha).slice(0,5)+")") : null;
  }
  if (id==="historial" && R.historialHoy) return ok(plural(R.historialHoy, "1 evento hoy", "% eventos hoy"));
  if (id==="rrhh" && R.rrhh) return R.rrhh.abiertas ? al(plural(R.rrhh.abiertas, "1 abierta", "% abiertas")) : null;
  if (id==="vacaciones" && R.vacaciones) return R.vacaciones.pendientes ? {t:plural(R.vacaciones.pendientes, "1 pendiente", "% pendientes"), alerta:true, rojo:true} : null;
  return null;
}
function chipEl(id, R, bloqueada){
  if (bloqueada) return el("span",{class:"chip",text:"Con usuario"});
  const chip = chipDe(id, R);
  if (chip) return el("span",{class:"chip"+(chip.alerta?" alerta":"")+(chip.rojo?" rojo":""),text:chip.t});
  return R===undefined ? el("span",{class:"chip cargando","aria-hidden":"true"}) : null;
}
function tarjetaMod(m, i, R, bloqueada){
  return el("button",{class:"mod"+(bloqueada?" lk":""),type:"button","data-id":m.id,style:`--mc:${m.c};--i:${i}`,onclick:()=>m.go?m.go():ir(m.id)},
    el("span",{class:"ico"}, icono(m.id)),
    el("span",{class:"t",text:m.t}), el("span",{class:"d",text:m.d}),
    chipEl(m.id, R, bloqueada));
}
function anillo(hecho, total){
  const r=30, c=2*Math.PI*r, p = total ? Math.min(1, hecho/total) : 0;
  const s = document.createElementNS("http://www.w3.org/2000/svg","svg");
  s.setAttribute("viewBox","0 0 72 72"); s.setAttribute("class","anillo"); s.setAttribute("role","img"); s.setAttribute("aria-label",`${hecho} de ${total} fichadas`);
  const mk = (t,a)=>{ const e=document.createElementNS("http://www.w3.org/2000/svg",t); for (const k in a) e.setAttribute(k,a[k]); s.append(e); return e; };
  mk("circle",{cx:36,cy:36,r,class:"pista"});
  mk("circle",{cx:36,cy:36,r,class:"avance","stroke-dasharray":c.toFixed(1),"stroke-dashoffset":(c*(1-p)).toFixed(1),transform:"rotate(-90 36 36)"});
  const t = mk("text",{x:36,y:36,"text-anchor":"middle","dominant-baseline":"central",class:"num"}); t.textContent = total ? `${hecho}/${total}` : "–";
  return s;
}
/* 3.7 · «Hoy en una mirada»: el día contado en frases cortas (clima, equipo, ventas) y lo que hay para resolver como accesos directos. */
const DIA_C = ["dom","lun","mar","mié","jue","vie","sáb"];
const diaCorto = f => DIA_C[new Date(f+"T12:00:00").getDay()];
function bloqueClima(C){
  if (!C || !(C.dias||[]).length) return null;
  const hoy = C.dias[0];
  const box = el("div",{class:"clima37"},
    el("div",{class:"clima-hoy"}, el("span",{class:"em","aria-hidden":"true",text:hoy.emoji}),
      el("div",{}, el("b",{text:`${hoy.max}° / ${hoy.min}° · ${hoy.desc}`}), el("span",{class:"k",text:`Clima en ${C.lugar}${hoy.prob!=null?" · lluvia "+hoy.prob+" %":""}`}))),
    el("div",{class:"clima-prox"}, C.dias.slice(1).map(d=>el("span",{class:"cp"+(d.lluvia?" lluvia":""),title:d.desc}, `${diaCorto(d.fecha)} ${d.emoji} ${d.max}°`, d.prob!=null&&d.prob>=30?el("small",{text:` ${d.prob} %`}):null))));
  if (C.aviso) box.append(el("div",{class:"aviso-lluvia",role:"note"}, el("b",{text:"🌧️ "+C.aviso.texto}), el("span",{text:C.aviso.accion}), C.aviso.dato ? el("span",{class:"dato-ll",text:"📈 "+C.aviso.dato}) : null));
  return box;
}
function tiraHoy(R){
  const box = el("section",{class:"hoy","aria-label":"Hoy en una mirada",style:"--i:0"});
  if (!R){ box.append(el("div",{class:"datos"}, el("span",{class:"chip cargando"}), el("span",{class:"chip cargando"}))); return box; }
  const tiles = el("div",{class:"tiles37"});
  const tile = (k, v, sub, cls, extra) => tiles.append(el("div",{class:"tile37 "+(cls||"")}, extra||null, el("span",{class:"k",text:k}), el("b",{text:v}), sub?el("span",{class:"sub37",text:sub}):null));
  const F = R.fichadas;
  if (F){
    if (F.abre) tile("Equipo hoy", F.esperadas ? `${F.entradas} de ${F.esperadas} fichadas` : `${F.entradas} fichadas`,
      [F.salidas ? `${F.salidas} ya salieron` : "", F.deVacaciones && vacOK() ? plural(F.deVacaciones, "1 de vacaciones", "% de vacaciones") : "", F.feriado ? "🎉 "+F.feriado : ""].filter(Boolean).join(" · "),
      F.esperadas && F.entradas < F.esperadas ? "atencion" : "ok", F.esperadas ? anillo(F.entradas, F.esperadas) : null);
    else tile("Equipo hoy", "Local cerrado", F.feriado ? "🎉 Feriado: "+F.feriado : "Hoy no es día de apertura", "neutro");
    if ((F.porSucursal||[]).length > 1) tile("Por sucursal", F.porSucursal.map(x=>`${x.nombre} ${x.abre ? x.entradas+"/"+x.esperadas : "cerrada"}`).join(" · "), "", "neutro");
  }
  if (R.cierre){ const v = R.cierre.vsDia;
    tile("Último cierre · "+diaCorto(R.cierre.fecha)+" "+fmtF(R.cierre.fecha).slice(0,5), moneyK(R.cierre.total),
      v ? `${v.pct>=0?"▲ +":"▼ "}${v.pct} % vs. el promedio de los ${["domingos","lunes","martes","miércoles","jueves","viernes","sábados"][new Date(R.cierre.fecha+"T12:00:00").getDay()]}` : "", v ? (v.pct>=0?"ok":"baja") : "neutro"); }
  if (R.mes && R.mes.total) tile("Mes en curso", moneyK(R.mes.total),
    R.mes.objetivo ? `${Math.round(R.mes.total/R.mes.objetivo*100)} % del objetivo (${moneyK(R.mes.objetivo)})` : R.mes.dias ? `${R.mes.dias} días con venta · ${moneyK(R.mes.total/R.mes.dias)} por día` : "", "neutro");
  const acc = [];
  const ir2 = (txt, href) => acc.push(el("a",{class:"accion37",href}, el("span",{text:txt}), icono("flecha",16)));
  if (R.manualesPendientes) ir2(plural(R.manualesPendientes, "1 fichaje manual por aprobar", "% fichajes manuales por aprobar"), "#/ingresos/pendientes");
  if (R.correccionesPendientes) ir2(plural(R.correccionesPendientes, "1 corrección de fichada", "% correcciones de fichada"), "#/ingresos/pendientes");
  if (R.vacaciones && R.vacaciones.pendientes) ir2(plural(R.vacaciones.pendientes, "1 pedido de vacaciones", "% pedidos de vacaciones") + (R.vacaciones.demoradas ? ` (${R.vacaciones.demoradas} con más de 3 días)` : ""), "#/vacaciones");
  if (R.acciones && R.acciones.vencidas) ir2(plural(R.acciones.vencidas, "1 acción correctiva vencida", "% acciones correctivas vencidas"), "#/acciones");
  (F && F.sucursalesIncompletas || []).forEach(x=>ir2(`Sucursal ${x.nombre}: falta ${x.faltan.join(", ")}`, "#/ingresos/sucursales"));
  const clima = bloqueClima(R.clima);
  if (!tiles.children.length && !acc.length && !clima){ box.hidden = true; return box; }   // 3.5: si no hay nada para informar, solo queda el saludo
  box.append(el("h2",{class:"hoy-tit",text:"Hoy en una mirada"}));
  if (clima) box.append(clima);
  if (tiles.children.length) box.append(tiles);
  if (acc.length) box.append(el("div",{class:"resolver37"}, el("span",{class:"k",text:"Para resolver"}), ...acc));
  return box;
}
/* ===================== 3.9zz39 · Panel general por áreas (pedido de María, 30/12) =====================
   Los jefes ven solo las áreas; al tocar una se despliegan sus bloques. Se abre de a una y se recuerda mientras dure la sesión. */
const AREA39_KEY = "hb_area39";
function panelAreas39(areas, visibles, R){
  const caja = el("div",{class:"areas39"}), abiertas = [];
  const cerrar = () => abiertas.forEach(f=>f(false));
  const fila = (id, t, e, sub, cuerpo, directo) => {
    const cab = el("button",{class:"area39-b",type:"button"}, el("span",{class:"area39-e","aria-hidden":"true",text:e}),
      el("span",{class:"area39-tx"}, el("b",{text:t}), sub?el("span",{text:sub}):null), el("span",{class:"area39-n",hidden:true}), el("span",{class:"area39-f"}, icono(directo?"flecha":"chevron",18)));
    const sec = el("section",{class:"area39","data-area":id,"aria-label":t}, el("h2",{class:"area39-h"}, cab));
    if (directo){ cab.onclick = directo; return sec; }
    const det = el("div",{class:"area39-c",id:"area39-"+id,hidden:true}, cuerpo); sec.append(det);
    const poner = si => { det.hidden = !si; sec.classList.toggle("on", si); cab.setAttribute("aria-expanded", String(si)); };
    cab.setAttribute("aria-controls", "area39-"+id); poner(false); abiertas.push(poner);
    cab.onclick = () => { const si = det.hidden; cerrar(); poner(si); ssSet(AREA39_KEY, si?id:""); if (si) sec.scrollIntoView({block:"nearest",behavior:"smooth"}); };
    if (ssGet(AREA39_KEY)===id) poner(true);
    return sec;
  };
  areas.forEach(([g,t,e])=>{ const L = visibles.filter(m=>(m.g||"control")===g); if (!L.length) return;
    if (L.length===1){ const m = L[0], sec = fila(g, t, e, m.t===t ? m.d : m.t, null, ()=>m.go?m.go():ir(m.id)); sec.dataset.mod = m.id; return caja.append(sec); }
    const grid = el("div",{class:"mods"}); L.forEach((m,i)=>grid.append(tarjetaMod(m, i, R, false)));
    caja.append(fila(g, t, e, L.map(m=>m.t===t?null:m.t.replace(" · prueba","")).filter(Boolean).join(" · "), grid)); });
  const hoy = el("div",{class:"stack"}, tiraHoy(R));
  if (tiene("cierre") || tiene("kpi")) hoy.append(el("div",{class:"banner-slot"}, bannerFeriados(R && R.feriados, {confirmar: tiene("cierre")})));
  if (S.perms.length) caja.append(fila("hoy", "Hoy en una mirada", "☀️", "Clima, equipo, último cierre y feriados", hoy));
  avisosAreas39(caja, R);
  return caja;
}
/* Numerito de avisos de cada área: cuántos bloques tienen algo para atender, así no se pierde nada con el área cerrada. */
function avisosAreas39(caja, R){
  caja.querySelectorAll(".area39").forEach(sec=>{ const n = sec.querySelector(".area39-n"), id = sec.dataset.area;
    const c = id==="hoy" ? (R && R.feriados && (R.feriados.pendientes||[]).length || 0) : sec.dataset.mod ? ((chipDe(sec.dataset.mod, R)||{}).alerta?1:0) : sec.querySelectorAll(".mod .chip.alerta").length;
    n.hidden = !c; n.textContent = c||""; n.setAttribute("aria-label", plural(c, "1 aviso", "% avisos")); });
}
function renderHome(){
  const main=$("main"); main.textContent="";
  document.body.classList.add("is-home");
  const staff = !!S.user, nombre = staff ? S.user.nombre.split(" ")[0] : null;
  const R = staff ? S.resumen : null;   // undefined = cargando, null = sin resumen
  const home = el("div",{class:"home"});
  home.append(el("header",{class:"saludo"}, el("h1",{tabindex:"-1",text: nombre ? `${saludoHora()}, ${nombre}` : saludoHora()}), el("p",{class:"fecha",text:fechaLarga()})));
  { const fb = bannerFiesta28(nombre); if (fb) home.append(fb); }   // 3.9zz28 · saludo en fechas especiales
  if (staff) home.append(filaSesion());
  if (staff) home.append(el("div",{class:"cumple-slot"}, slotCumple(R)));   // 3.9zj
  const jefe39 = staff && !empMods(S.user);   // 3.9zz39 · jefes y administración: panel por áreas desplegables
  if (staff && S.perms.length && !jefe39) home.append(tiraHoy(R));
  /* 3.3: banner de feriados (próximos 30 días en días de apertura + pendientes de confirmar) arriba del tablero, solo para quien ve cierre/KPIs. */
  if (jefe39) home.append(el("div",{class:"fichaje39"}));
  if (staff && !jefe39 && (tiene("cierre") || tiene("kpi"))) home.append(el("div",{class:"banner-slot"}, bannerFeriados(R && R.feriados, {confirmar: tiene("cierre")})));
  home.append(el("button",{class:"cta",type:"button",style:"--i:1",onclick:()=>{ location.hash="#/empleados/fichar"; }},
    el("span",{class:"ic"}, icono("camara",26)),
    el("span",{class:"tx"}, el("b",{text:"Fichar entrada o salida"}), el("span",{text:"Con tu usuario y PIN. Ubicación activada, sacate la foto y listo."})),
    el("span",{class:"fl"}, icono("flecha",20))));
  if (vacOK() && !jefe39) home.append(el("button",{class:"cta sec",type:"button",style:"--i:2",onclick:()=>{ location.hash="#/empleados/vacaciones"; }},
    el("span",{class:"ic"}, icono("vacaciones",26)),
    el("span",{class:"tx"}, el("b",{text:"Mis vacaciones"}), el("span",{text:"Pedí tus vacaciones y mirá el estado de tus solicitudes."})),
    el("span",{class:"fl"}, icono("flecha",20))));
  const resto = MODULOS.filter(m=>m.id!=="empleados");
  const visibles = resto.filter(m=>(m.id!=="vacaciones" || vacOK()) && (!m.perm || (staff && puedeVer(m))));   // 3.9zz4
  if (staff && tiene("personal")) visibles.splice(0, 0, PERSONAL);
  // 3.9zz28 · Inicio por áreas (más fácil de encontrar cada cosa): Ventas · Administración · Equipo · Control
  const AREAS = [["ventas","Ventas","🛍️"],["admin","Administración","💼"],["produccion","Producción","🧵"],["equipo","Equipo","👥"],["control","Control y ajustes","🛡️"]];
  let ix = 2;
  if (jefe39) home.append(panelAreas39(AREAS, visibles, R));
  else AREAS.forEach(([g,t,e])=>{ const L = visibles.filter(m=>(m.g||"control")===g); if (!L.length) return;
    const grid = el("div",{class:"mods"}); L.forEach(m=>grid.append(tarjetaMod(m, ix++, R, false)));
    home.append(el("section",{class:"area28","aria-label":t}, el("h2",{class:"area28-t"}, el("span",{"aria-hidden":"true",text:e}), " "+t), grid)); });
  /* Acceso de jefes y administración (3.2): tarjeta secundaria de ancho completo; pide usuario y PIN una sola vez y abre el panel. */
  if (!staff) home.append(el("button",{class:"acceso",type:"button",style:`--i:${visibles.length+2}`,onclick:()=>ir("acceso")},
    el("span",{class:"ic"}, icono("acceso",24)),
    el("span",{class:"tx"}, el("b",{text:"Jefes y Administración"}), el("span",{text:"Panel de gestión y control"})),
    el("span",{class:"fl"}, icono("flecha",20))));
  main.append(home);
  if (staff && S.resumen) aplicarResumen(S.resumen);   // 3.9zz41 · al volver al inicio no se pierde el recordatorio de fichaje
  if (staff) cargarResumen();   // 3.9zj: también sin módulos, para los cumpleaños
}

/* ===================== 3.9zz28 · Saludo en fechas especiales =====================
   Pedido de María (23/12): en días festivos, como Nochebuena, un anuncio de saludo arriba del inicio.
   Se calcula en el teléfono (hora de Buenos Aires); se puede cerrar y no vuelve a salir ese día. */
function fiesta28(f){
  f = f || hoyAR39(); const md = f.slice(5), y = Number(f.slice(0,4));
  const dom3 = (mes) => { const d = new Date(Date.UTC(y, mes-1, 1)); const prim = (7 - d.getUTCDay()) % 7 + 1; return String(mes).padStart(2,"0")+"-"+String(prim+14).padStart(2,"0"); };
  const F = {
    "12-22":{e:"✨", t:"¡Se vienen las fiestas!", d:"Últimos días fuertes de ventas: gracias por el esfuerzo de todo el equipo.", c:"oro"},
    "12-23":{e:"✨", t:"¡Se vienen las fiestas!", d:"Mañana es Nochebuena. Gracias por el esfuerzo de todo el equipo en estos días.", c:"oro"},
    "12-24":{e:"🎄", t:"¡Feliz Nochebuena!", d:"Que pasen una noche hermosa con los suyos. Gracias por todo lo que dieron este año.", c:"navidad"},
    "12-25":{e:"🎁", t:"¡Feliz Navidad!", d:"Les deseamos una Navidad llena de paz y alegría.", c:"navidad"},
    "12-31":{e:"🥂", t:"¡Feliz fin de año!", d:"Gracias por este año juntos. ¡Por un 2027 todavía mejor!", c:"oro"},
    "01-01":{e:"🎆", t:"¡Feliz Año Nuevo!", d:"Que este año venga con mucha salud, alegría y buenas ventas.", c:"oro"},
    "01-06":{e:"👑", t:"¡Feliz Día de Reyes!", d:"Un día para seguir celebrando.", c:"oro"},
    "02-14":{e:"💘", t:"¡Feliz San Valentín!", d:"Un buen día para regalar: ¡a vender con todo!", c:"rosa"},
    "03-08":{e:"💜", t:"Día Internacional de la Mujer", d:"Un saludo especial a todas las mujeres del equipo.", c:"violeta"},
    "07-20":{e:"🤝", t:"¡Feliz Día del Amigo!", d:"Gracias por ser equipo.", c:"oro"},
    "09-26":{e:"🛍️", t:"¡Feliz Día del Empleado de Comercio!", d:"Gracias a cada persona que atiende, vende y sostiene los locales.", c:"violeta"}
  };
  F[dom3(10)] = {e:"💐", t:"¡Feliz Día de la Madre!", d:"Un saludo enorme a todas las mamás del equipo y a nuestras clientas.", c:"rosa"};
  F[dom3(6)] = {e:"👔", t:"¡Feliz Día del Padre!", d:"Un saludo a todos los papás.", c:"oro"};
  return F[md] ? Object.assign({fecha:f}, F[md]) : null;
}
function bannerFiesta28(nombre){
  const x = fiesta28(); if (!x) return null;
  const k = "hb_fiesta_"+x.fecha; try{ if (localStorage.getItem(k)) return null; }catch(e){}
  const b = el("div",{class:"fiesta28 f-"+x.c, role:"status"},
    el("div",{class:"fiesta28-nieve","aria-hidden":"true"}, ...Array.from({length:14},(_,i)=>el("i",{style:`--x:${(i*7.3)%100}%;--d:${4+(i%5)}s;--r:${(i*37)%360}deg;--t:${-(i%7)}s`, text: x.c==="navidad" ? (i%3?"❄":"✦") : (i%3?"✦":"•")}))),
    el("span",{class:"fiesta28-e","aria-hidden":"true",text:x.e}),
    el("div",{class:"fiesta28-tx"}, el("b",{text:x.t}), el("span",{text:x.d}), el("small",{text:"— Hey Blackk"})),
    el("button",{class:"fiesta28-x",type:"button","aria-label":"Cerrar saludo",text:"✕",onclick:e=>{ try{ localStorage.setItem(k,"1"); }catch(_){} e.currentTarget.closest(".fiesta28").remove(); }}));
  return b;
}
/* 3.9zj · Cumpleaños en el panel (llega con el resumen del día). */
function slotCumple(R){
  if (!R || !R.cumple) return null;
  return bloqueCumple(R.cumple, { llamar:(fn,...a)=>api(fn, S.token, ...a), nombre:S.user.nombre,
    alCambiar:C=>{ if (S.resumen) S.resumen.cumple = C; const sl = document.querySelector(".home .cumple-slot"); if (sl){ sl.textContent=""; const b = slotCumple(S.resumen); if (b) sl.append(b); } } });
}
/* Fila de sesión del panel: quién está adentro, qué rol tiene, cuándo se cierra sola y el botón para cerrarla. */
function filaSesion(){
  const u = S.user, min = Math.round(limInact()/60000);
  // 3.7: fila discreta (sin título de «panel»): quién está, cuándo se cierra sola, pendientes y salir.
  return el("div",{class:"sesion",style:"--i:0"},
    el("span",{class:"punto37","aria-hidden":"true"}),
    el("span",{class:"tx",text:`Sesión activa · ${rolTxt(u)} · se cierra sola tras ${min} min sin uso`}),
    el("span",{class:"badge-slot"}, badgePendientes(S.resumen)),
    el("button",{class:"btn sm ghost",type:"button",onclick:()=>salir("Sesión cerrada")}, icono("salir",16), " Cerrar sesión"));
}
/* 3.4 · Contador rojo de pendientes (fichajes manuales, correcciones y vacaciones) en la fila de sesión del panel. */
function badgePendientes(R){
  const n = R && R.pendientesTotal; if (!n) return null;
  const destino = (R.manualesPendientes||R.correccionesPendientes) && tiene("ingresos") || !tiene("vacaciones") ? "#/ingresos/pendientes" : "#/vacaciones";
  return el("a",{class:"badge-rojo",href:destino,"aria-label":plural(n, "1 pendiente por resolver", "% pendientes por resolver")}, String(n), el("span",{text:n===1?" pendiente":" pendientes"}));
}
/* 3.3 · Banner de feriados: próximos (30 días, solo días de apertura) y pendientes de confirmar, resolubles con un toque.
   F = R.feriados del resumen (o K.feriados de los KPIs). confirmar: si la persona puede confirmar (permiso "cierre"). */
function bannerFeriados(F, {confirmar=false, alConfirmar=null}={}){
  const box = el("section",{class:"banner feriados","aria-label":"Feriados"});
  if (F===undefined){ box.append(el("span",{class:"chip cargando"})); return box; }   // todavía cargando
  if (F===null){ box.hidden=true; return box; }                                     // sin resumen (sin conexión)
  const prox = F.proximos||[], pend = F.pendientes||[];
  const sync = F.sync;
  if (!prox.length && !pend.length && (!sync || sync.ok!==false)){ box.hidden=true; return box; }
  const cab = el("div",{class:"bh"}, el("span",{class:"ic"}, icono("feriado",20)), el("b",{text:"Feriados"}));
  box.append(cab);
  if (sync && sync.ok===false) box.append(el("p",{class:"hint",text:"⚠️ No pude actualizar los feriados, usando la última lista guardada" + (sync.ultimaOk ? " (del "+new Date(sync.ultimaOk).toLocaleDateString("es-AR")+")" : "") + "."}));
  if (prox.length) box.append(el("div",{class:"bl"}, el("span",{class:"k",text:"Próximos 30 días (mié–sáb)"}), el("ul",{}, prox.map(f=>el("li",{}, el("b",{class:"mono",text:fmtF(f.fecha).slice(0,5)}), ` ${f.dia} · ${f.nombre}`, f.finDeSemanaLargo?el("span",{class:"pill",text:"finde largo"}):null, f.palermo?el("span",{class:"pill "+(f.palermo==="cerrado"?"bad":"ok"),text:f.palermo==="cerrado"?"cerrado":"abre"}):null)))));
  if (pend.length){
    const ul = el("ul",{class:"pendf"});
    pend.forEach(f=>{
      const li = el("li",{}, el("span",{}, el("b",{class:"mono",text:fmtF(f.fecha).slice(0,5)}), ` ${f.dia} · ${f.nombre}`, el("span",{class:"pill warn",text:"Feriado: confirmar si abrió"})));
      if (confirmar){
        const acc = el("span",{class:"row"});
        const bt = (txt, est, cls) => el("button",{class:"btn sm "+(cls||""),type:"button",text:txt,onclick:async e=>{ const b=e.currentTarget; spinBtn(b); try{ const r = await apiS("confirmarFeriado", f.fecha, est); toast(est==="cerrado"?"Marcado: estuvo cerrado (excluido de promedios y proyección)":"Marcado: abrió (queda como cierre pendiente de carga)"); if (alConfirmar) alConfirmar(r); else { if (S.resumen && S.resumen.feriados) S.resumen.feriados = {...S.resumen.feriados, pendientes:r.pendientes, proximos:r.proximos}; box.replaceWith(bannerFeriados(S.resumen && S.resumen.feriados, {confirmar, alConfirmar})); } }catch(x){ unspin(b); toast(msgErr(x)); } }});
        acc.append(bt("Estuvo cerrado","cerrado"), bt("Abrió","abierto","primary"));
        li.append(acc);
      }
      ul.append(li);
    });
    box.append(el("div",{class:"bl"}, el("span",{class:"k",text:plural(pend.length, "1 feriado pendiente de confirmar", "% feriados pendientes de confirmar")}), ul,
      el("p",{class:"hint",text:"Nunca se asume que el local cerró. «Estuvo cerrado»: el día no cuenta en promedios ni proyección. «Abrió»: queda como cierre pendiente de carga en la planilla."})));
  }
  return box;
}
/* Actualiza en el lugar la tira "Hoy" y los chips con el resumen recibido, sin redibujar el panel. */
function aplicarResumen(R){
  if (S.view!=="home") return;
  const hoy = document.querySelector(".home .hoy"); if (hoy) hoy.replaceWith(tiraHoy(R));
  const cs = document.querySelector(".home .cumple-slot"); if (cs){ const fo = cs.querySelector("form textarea"); if (!fo){ cs.textContent=""; const b = slotCumple(R); if (b) cs.append(b); } }
  const bs = document.querySelector(".home .badge-slot"); if (bs){ bs.textContent=""; const b=badgePendientes(R); if (b) bs.append(b); }
  const f39 = document.querySelector(".home .fichaje39"), slot = document.querySelector(".home .banner-slot");
  if (f39) f39.textContent="";
  if (slot){ slot.textContent=""; slot.append(bannerFeriados(R && R.feriados, {confirmar: tiene("cierre")})); }
  if (R && R.miFichaje && (f39||slot)) (f39||slot).prepend(el("div",{class:"notice warn",style:"font-weight:600"}, "⏰ "+R.miFichaje.texto+" ", el("button",{class:"btn sm",type:"button",text:R.miFichaje.tipo==="abierta"?"Cargar":"Fichar ahora",onclick:()=>{ location.hash="#/empleados/fichar"; }})));   // 3.9zz41 · mismo aviso para todos
  if (R && R.vacaciones && R.vacaciones.pendientes && !aplicarResumen._avisado){ aplicarResumen._avisado=true; if (tiene("vacaciones")) toast(`📬 ${plural(R.vacaciones.pendientes, "1 solicitud de vacaciones pendiente", "% solicitudes de vacaciones pendientes")}`); }
  document.querySelectorAll(".home .mod:not(.lk)").forEach(b=>{ const viejo=b.querySelector(".chip"); const nuevo=chipEl(b.dataset.id, R, false); if (viejo) nuevo ? viejo.replaceWith(nuevo) : viejo.remove(); else if (nuevo) b.append(nuevo); });
  { const c = document.querySelector(".home .areas39"); if (c) avisosAreas39(c, R); }
}
/* Resumen del día: se muestra el último conocido al instante y se actualiza en segundo plano (como mucho cada minuto). */
async function cargarResumen(){
  if (S.resumen===undefined){ const c = lsParse(ssGet(RESUMEN_KEY)); if (c && c.uid===S.user.id){ S.resumen=sinVac40(c.r); aplicarResumen(S.resumen); } }
  if (S.resumenTs && Date.now()-S.resumenTs < 60000) return;
  S.resumenTs = Date.now();
  try{ const r = sinVac40(await apiS("resumenHoy")); S.resumen = r; ssSet(RESUMEN_KEY, JSON.stringify({uid:S.user.id, r})); aplicarResumen(r); }
  catch(e){ if (S.resumen===undefined){ S.resumen=null; aplicarResumen(null); } }
}
/* ===================== Empleados: fichada y administración de personal ===================== */
function tabs(main, items, activo, onSel){
  const bar = el("div",{class:"subtabs",role:"tablist"});
  const body = el("div",{class:"subbody"});
  const sel = id => { [...bar.children].forEach(b=>b.setAttribute("aria-selected", b.dataset.id===id?"true":"false")); body.textContent="";
    try{ history.replaceState(null,"","#/"+S.view+"/"+id); }catch(e){} onSel(id, body); };
  items.forEach(([id,t])=>bar.append(el("button",{class:"subtab",type:"button",role:"tab","data-id":id,text:t,onclick:()=>sel(id)})));
  const sub = (location.hash.split("/")[2]||"");
  main.append(bar, body); sel(items.some(x=>x[0]===sub) ? sub : (activo || items[0][0]));
}
function vEmpleados(main){
  const items = [["fichar","📸 Fichar entrada / salida"]].concat(vacOK() ? [["vacaciones","🏖️ Vacaciones"]] : []);   // 3.9zz4 · solo María
  if (S.user && tiene("personal")) items.push(["personal","🗂️ Personal (altas y bajas)"]);
  else items.push(["personal","🗂️ Personal (jefes)"]);
  if (S.user && S.user.rol==="admin") items.push(["permisos","🔐 Permisos de jefes"]);   // 3.6: solo administración
  tabs(main, items, "fichar", (id, body)=> id==="fichar" ? vFichar(body) : id==="vacaciones" && vacOK() ? vVacacionesEmp(body) : id==="permisos" ? vPermisosJefes(body) : (S.user && tiene("personal") ? vPersonal(body) :
    S.user ? body.append(el("div",{class:"card empty",text:"🔒 Solo jefes y administración pueden gestionar el personal."})) : loginCard(body,"Solo jefes: ingresá con tu usuario y PIN de 6 números.",()=>route())));
}

/* ----- Fichada (sesión propia del empleado; no toca la sesión de un jefe abierta en el mismo equipo) ----- */
const F = { token:null, t:null, compartido:false };
/* 3.9zz15 · Empleados con módulos habilitados (rol «empleado» con permisos personalizados: Canjes, Producción, Pedidos…): un solo ingreso.
   Al identificarse para fichar quedan adentro de la app con sus módulos; la fichada usa esa misma sesión (no se cierra al terminar de fichar).
   El resto de los empleados sigue igual (sesión de fichada aparte, que se cierra sola). */
const empMods = u => !!u && u.rol==="empleado" && (u.permisos||[]).length>0;
function finFichada(){ if (F.token && !F.compartido) api("logout",F.token).catch(()=>{}); F.token=null; F.compartido=false; clearTimeout(F.t); }
/* Fin de la pantalla de fichada: el empleado con módulos vuelve al inicio (sigue con su sesión); el resto, a identificarse de nuevo. */
function cerrarFichada(body){ const c = F.compartido; finFichada(); if (c && S.user) return ir("home"); body.textContent=""; vFichar(body); }
function vFichar(body){
  finFichada();
  if (S.user && empMods(S.user) && S.token){ F.token=S.token; F.compartido=true; F.nombre=S.user.nombre; return jornada(body); }
  const u = el("input",{type:"text",autocomplete:"username",autocapitalize:"none",spellcheck:"false",placeholder:"Tu usuario",maxlength:"20","aria-label":"Usuario"});
  const p = el("input",{type:"password",inputmode:"numeric",autocomplete:"current-password",maxlength:"6",placeholder:"Tu PIN (4 números)","aria-label":"PIN"});
  const err = el("div",{class:"notice bad",hidden:true}), b = el("button",{class:"btn primary big-btn",type:"submit",text:"Continuar"});
  body.append(el("form",{class:"card lockcard",onsubmit:async e=>{ e.preventDefault(); err.hidden=true; spinBtn(b,"Verificando…");
      try{ const r = await api("login", u.value.trim(), p.value, {jornada:true}); p.value=""; F.token=r.token; F.nombre=r.user.nombre;
        if (empMods(r.user) && (!S.user || S.user.id===r.user.id)){ setUser(r); F.compartido=true; }   // 3.9zz15 · un solo ingreso (jurado: nunca pisa la sesión abierta de un jefe)
        body.textContent=""; jornada(body, r.jornada); }
      catch(x){ unspin(b); err.textContent=msgErr(x); err.hidden=false; p.value=""; } }},
    el("div",{class:"lockicon",text:"👋"}), el("h2",{text:"Identificate para fichar"}),
    el("p",{class:"lead",text:"Usá el usuario y el PIN que te dio tu jefe. Nadie más puede ver tus registros."}), el("div",{class:"grid"}, u, p, err, b)));
  setTimeout(()=>u.focus(),60);
}
/* 3.7 · Contratación: días que trabaja + horario. Calcula al instante la carga por día, por semana y del mes en curso. */
const DIAS_SEM = [[1,"Lu"],[2,"Ma"],[3,"Mi"],[4,"Ju"],[5,"Vi"],[6,"Sá"],[0,"Do"]];
const txtMin = m => { const h = Math.floor(m/60), r = Math.round(m%60); return r ? `${h} h ${r} min` : `${h} h`; };
function diasDelMes(dias){ const d = new Date(), y = d.getFullYear(), m = d.getMonth(), n = new Date(y, m+1, 0).getDate(); let c = 0; for (let i=1;i<=n;i++) if (dias.includes(new Date(y,m,i).getDay())) c++; return c; }
function editorContrato(h, diasSuc){
  h = h || {}; const sel = new Set(h.dias && h.dias.length ? h.dias : (h.entrada ? (diasSuc||[]) : (diasSuc||[1,2,3,4,5])));
  const e1 = el("input",{type:"time",value:h.entrada||"","aria-label":"Hora de entrada"}), e2 = el("input",{type:"time",value:h.salida||"","aria-label":"Hora de salida"});
  const calc = el("p",{class:"carga37",role:"status"});
  const chips = el("div",{class:"dias37",role:"group","aria-label":"Días que trabaja"}, DIAS_SEM.map(([d,t])=>{ const b = el("button",{type:"button",class:"dia37"+(sel.has(d)?" on":""),"aria-pressed":String(sel.has(d)),text:t});
    b.onclick = ()=>{ sel.has(d) ? sel.delete(d) : sel.add(d); b.classList.toggle("on", sel.has(d)); b.setAttribute("aria-pressed", String(sel.has(d))); upd(); }; return b; }));
  const minDia = () => { if (!e1.value || !e2.value || e2.value <= e1.value) return 0; const [a,b]=e1.value.split(":").map(Number), [c,d]=e2.value.split(":").map(Number); return (c*60+d)-(a*60+b); };
  const upd = () => { const m = minDia(), dias = [...sel];
    calc.textContent = !e1.value && !e2.value ? "Cargá entrada y salida para calcular la carga horaria." : !m ? "⚠️ La salida tiene que ser después de la entrada." : !dias.length ? "⚠️ Elegí al menos un día." :
      `${txtMin(m)} por día · ${txtMin(m*dias.length)} por semana · ≈ ${txtMin(m*diasDelMes(dias))} este mes (${diasDelMes(dias)} días, antes de feriados${vacOK()?" y vacaciones":""})`; };
  e1.oninput = upd; e2.oninput = upd; upd();
  return { el: el("div",{class:"grid contrato37"}, el("span",{class:"k",text:"Días que trabaja"}), chips,
      el("div",{class:"grid2"}, el("label",{class:"f"},"Entra",e1), el("label",{class:"f"},"Sale",e2)), calc),
    valor: () => (!e1.value && !e2.value) ? null : { entrada:e1.value, salida:e2.value, dias:[...sel] },
    completo: () => !!(minDia() && sel.size) };
}
const contratoTxt = c => c ? `🕑 ${c.diasTxt} · ${c.entrada}–${c.salida} · ${txtMin(c.minDia)}/día · ${txtMin(c.minSemana)}/semana` : "";
/* ----- Personal (jefes) ----- */
/* L: lista ya cargada (después de un alta, baja, etc. se actualiza en el teléfono con lo que devolvió el servidor, sin volver a pedirla). */
let SUCS = [];
async function vPersonal(body, L){
  if (!L){
    body.append(el("div",{class:"card empty"}, el("span",{class:"spin"})," Cargando personal…"));
    try{ [L, SUCS] = await Promise.all([apiS("listarPersonal"), apiS("listarSucursales").catch(()=>[])]); }catch(e){ body.textContent=""; return body.append(el("div",{class:"card notice bad",text:msgErr(e)})); }
  }
  body.textContent="";
  const esAdmin = S.user.rol==="admin";
  // Alta
  const n = el("input",{type:"text",maxlength:"60",placeholder:"Nombre y apellido",required:true});
  const u = el("input",{type:"text",maxlength:"20",placeholder:"Usuario para entrar (ej.: lucia)",autocapitalize:"none",required:true});
  const s = el("input",{type:"text",maxlength:"40",placeholder:"Sector o puesto (ej.: Showroom)"});
  const fi = el("input",{type:"date",value:hoy()});
  const su = el("select",{"aria-label":"Sucursal"}, ...(SUCS.length ? SUCS : [{nombre:"Palermo"}]).filter(x=>x.activa!==false).map(x=>el("option",{value:x.nombre,text:x.nombre})));
  const rol = el("select",{}, el("option",{value:"empleado",text:"Empleado (solo ficha)"}), esAdmin?el("option",{value:"responsable",text:"Jefe / Responsable"}):null, esAdmin?el("option",{value:"admin",text:"Administración"}):null);
  const pin = el("input",{type:"password",inputmode:"numeric",maxlength:"4",placeholder:"PIN de 4 números",autocomplete:"new-password"});
  const ayudaPin = el("span",{class:"hint",text:"Empleados: 4 números. Evitá 1234, 0000 o fechas obvias."});
  rol.onchange = ()=>{ const L6 = rol.value!=="empleado"; pin.maxLength = L6?6:4; pin.placeholder = L6?"PIN de 6 números":"PIN de 4 números"; ayudaPin.textContent = L6?"Jefes y administración: 6 números.":"Empleados: 4 números. Evitá 1234, 0000 o fechas obvias."; };
  const diasSuc = () => { const x = SUCS.find(z=>z.nombre===su.value); return x && x.dias ? x.dias : null; };
  let ctr = editorContrato(null, diasSuc()); const ctrSlot = el("div",{}, ctr.el);
  const sugerido = el("p",{class:"hint",hidden:true,text:"💡 Contratación propuesta con lo que ya informó la administración. Revisala y cambiala si hace falta."});
  let tocado = false; ctrSlot.addEventListener("input", ()=>{ tocado = true; }); ctrSlot.addEventListener("click", e=>{ if (e.target.closest(".dia37")) tocado = true; });
  const sugerir = async ()=>{ if (tocado || rol.value!=="empleado" || n.value.trim().length < 3) return;
    let h = null; try{ h = await apiS("contratoSugerido", n.value, su.value); }catch(e){}
    ctr = editorContrato(h ? Object.assign({}, h, {dias: h.dias || diasSuc()}) : null, diasSuc()); ctrSlot.replaceChildren(ctr.el); sugerido.hidden = !h; };
  n.addEventListener("change", sugerir);
  su.addEventListener("change", ()=>{ if (!tocado) sugerir(); });
  const b = el("button",{class:"btn primary",type:"submit",text:"➕ Dar de alta"});
  body.append(el("form",{class:"card",onsubmit:async e=>{ e.preventDefault(); spinBtn(b,"Guardando…");
      if (rol.value==="empleado" && !ctr.completo()){ unspin(b); return toast("Cargá la contratación: días que trabaja, hora de entrada y de salida."); }
      try{ const r = await apiS("altaEmpleado", {nombre:n.value, legajo:u.value, sector:s.value, fechaIngreso:fi.value, rol:rol.value, pin:pin.value, sucursal:su.value, horario: ctr.valor()});
        pin.value=""; toast(`✅ ${r.user.nombre} dado/a de alta. Usuario: ${r.user.legajo.toLowerCase()}`);
        if (r.pinInicial) modal(el("div",{class:"grid"}, el("h2",{text:"PIN generado"}), el("p",{class:"lead",text:"Comunicáselo en persona. No se vuelve a mostrar."}), el("div",{class:"big mono",text:r.pinInicial})));
        L.push(r.user); body.textContent=""; vPersonal(body, L); }
      catch(x){ unspin(b); toast(msgErr(x)); } }},
    el("h2",{text:"Alta de personal"}), el("p",{class:"lead",text:"Asigná el nombre, el usuario y el PIN con el que va a fichar. Solo se piden los datos necesarios."}),
    el("div",{class:"grid2"}, el("label",{class:"f"},"Nombre y apellido",n), el("label",{class:"f"},"Usuario",u), el("label",{class:"f"},"Sector o puesto",s),
      el("label",{class:"f"},"Fecha de ingreso",fi), el("label",{class:"f"},"Sucursal",su), el("label",{class:"f"},"Tipo de acceso",rol), el("label",{class:"f"},"PIN",pin,ayudaPin)),
    el("h3",{text:"Contratación"}), sugerido, ctrSlot, b));
  // Listado
  const q = el("input",{type:"search",placeholder:"Buscar por nombre o usuario"}), fe = el("select",{}, el("option",{value:"activo",text:"Activos"}), el("option",{value:"inactivo",text:"Dados de baja"}), el("option",{value:"",text:"Todos"}));
  const lista = el("div",{class:"plist"});
  const pintar = ()=>{ lista.textContent=""; const t=q.value.trim().toLowerCase();
    L.filter(x=>(!fe.value||x.estado===fe.value)&&(!t||(x.nombre+" "+x.legajo).toLowerCase().includes(t))).sort((a,b)=>a.nombre.localeCompare(b.nombre)).forEach(x=>lista.append(fichaPersona(x, body, L)));
    if (!lista.children.length) lista.append(el("div",{class:"empty",text:"Sin resultados."})); };
  q.oninput=pintar; fe.onchange=pintar;
  body.append(el("div",{class:"card"}, el("h2",{text:"Personal"}), el("div",{class:"row"}, q, fe, el("button",{class:"btn sm",type:"button",text:"↻",title:"Actualizar la lista","aria-label":"Actualizar la lista",onclick:()=>{ body.textContent=""; vPersonal(body); }})), lista)); pintar();
}
function fichaPersona(x, body, L){
  const esAdmin = S.user.rol==="admin", yo = x.id===S.user.id, rolTxt = {empleado:"Empleado",responsable:"Jefe / Responsable",admin:"Administración"}[x.rol];
  const acc = el("div",{class:"row"});
  /* Se vuelve a dibujar con la persona ya actualizada (lo que devolvió el servidor), sin otra llamada. */
  const recargar = (nuevo)=>{ if (nuevo){ const i=L.findIndex(p=>p.id===x.id); if (i>=0) L[i]=Object.assign({}, L[i], nuevo); } body.textContent=""; vPersonal(body, L); };
  const puede = x.rol==="empleado" || esAdmin;
  if (x.estado==="activo" && puede){
    acc.append(el("button",{class:"btn sm",type:"button",text:"🔑 PIN nuevo",onclick:async()=>{
      const largo = x.largoPin||4, inp = el("input",{type:"password",inputmode:"numeric",maxlength:String(largo),placeholder:`PIN de ${largo} números (vacío = generar)`});
      const ok = el("button",{class:"btn primary",type:"button",text:"Asignar"});
      const m = modal(el("div",{class:"grid"}, el("h2",{text:"PIN nuevo para "+x.nombre}), el("p",{class:"lead",text:"Se cierran sus sesiones abiertas y se desbloquea si estaba bloqueado."}), inp, el("div",{class:"row"}, ok, el("button",{class:"btn",type:"button",text:"Cancelar",onclick:()=>m.cerrar()}))));
      ok.onclick = async ()=>{ spinBtn(ok,"Guardando…"); try{ const r = await apiS("resetPin", x.id, inp.value||null); m.cerrar();
          if (r.pinInicial) modal(el("div",{class:"grid"}, el("h2",{text:"PIN generado"}), el("p",{class:"lead",text:"Comunicáselo en persona."}), el("div",{class:"big mono",text:r.pinInicial})));
          else toast("✅ PIN actualizado"); recargar({bloqueado:false}); }catch(e){ unspin(ok); toast(msgErr(e)); } };
    }}));
    acc.append(el("button",{class:"btn sm",type:"button",text:"🕑 Contratación",onclick:()=>editarSucHoras(x, recargar)}));
    if (esAdmin) acc.append(el("button",{class:"btn sm",type:"button",text:"🏷️ Sectores",onclick:()=>editarSectores(x, recargar)}));
    acc.append(el("button",{class:"btn sm",type:"button",text:x.registraIngreso?"⏸ No ficha":"▶ Ficha",title:"Habilitar o no la fichada",onclick:async e=>{ const bt=e.currentTarget; spinBtn(bt); try{ recargar(await apiS("editarEmpleado",x.id,{registraIngreso:!x.registraIngreso})); }catch(err){ unspin(bt); toast(msgErr(err)); } }}));
    if (!yo) acc.append(el("button",{class:"btn sm danger",type:"button",text:"⛔ Dar de baja",onclick:async()=>{
      const f = el("input",{type:"date",value:hoy()}), mo = el("input",{type:"text",maxlength:"200",placeholder:"Motivo (opcional)"}), ok = el("button",{class:"btn danger",type:"button",text:"Confirmar baja"});
      const m = modal(el("div",{class:"grid"}, el("h2",{text:"Baja de "+x.nombre}), el("p",{class:"lead",text:"Se desactiva el acceso, se cierran sus sesiones y no puede volver a fichar. Su historial y sus fotos se conservan según la política de retención."}),
        el("label",{class:"f"},"Fecha efectiva",f), el("label",{class:"f"},"Motivo",mo), el("div",{class:"row"}, ok, el("button",{class:"btn",type:"button",text:"Cancelar",onclick:()=>m.cerrar()}))));
      ok.onclick = async ()=>{ spinBtn(ok,"Procesando…"); try{ const r = await apiS("bajaEmpleado", x.id, f.value, mo.value); m.cerrar(); toast("Baja registrada"); recargar(r); }catch(e){ unspin(ok); toast(msgErr(e)); } };
    }}));
  }
  if (x.estado!=="activo" && puede) acc.append(el("button",{class:"btn sm",type:"button",text:"♻️ Reactivar",onclick:async()=>{
    const largo = x.largoPin||4, inp = el("input",{type:"password",inputmode:"numeric",maxlength:String(largo),placeholder:`PIN nuevo de ${largo} números (vacío = generar)`}), ok = el("button",{class:"btn primary",type:"button",text:"Reactivar"});
    const m = modal(el("div",{class:"grid"}, el("h2",{text:"Reactivar a "+x.nombre}), el("p",{class:"lead",text:"Se reutiliza su usuario (sin duplicar) y queda registrado quién lo reactivó."}), inp, el("div",{class:"row"}, ok, el("button",{class:"btn",type:"button",text:"Cancelar",onclick:()=>m.cerrar()}))));
    ok.onclick = async ()=>{ spinBtn(ok,"Procesando…"); try{ const r = await apiS("reactivarEmpleado", x.id, inp.value||null); m.cerrar();
        if (r.pinInicial) modal(el("div",{class:"grid"}, el("h2",{text:"PIN generado"}), el("div",{class:"big mono",text:r.pinInicial}))); else toast("✅ Reactivado"); recargar(r.user); }catch(e){ unspin(ok); toast(msgErr(e)); } };
  }}));
  if (esAdmin && !yo && x.estado==="activo") acc.append(el("button",{class:"btn sm",type:"button",text:"🛡️ Rol y permisos",onclick:()=>editarPermisos(x, recargar)}));
  return el("div",{class:"persona"+(x.estado!=="activo"?" off":"")},
    el("div",{class:"pinfo"}, el("b",{text:x.nombre}), el("span",{class:"mono",text:"usuario: "+x.legajo.toLowerCase()}),
      el("span",{text:[rolTxt, "🏬 "+(x.sucursal||"Palermo"), x.sector, x.fechaIngreso?"desde "+fmtF(x.fechaIngreso):"", x.contrato ? "" : x.horasEsperadas?`${x.horasEsperadas.horas} h por ${x.horasEsperadas.tipo==="semana"?"semana":"día"}`:""].filter(Boolean).join(" · ")}),
      x.dueno ? el("span",{class:"pill",text:"👑 Dueño · no ficha"}) : x.contrato ? el("span",{class:"hint",text:"⏱️ Pactado: "+contratoTxt(x.contrato)}) : (x.estado==="activo" && x.registraIngreso ? el("span",{class:"pill warn",text:"Sin contratación cargada"}) : null),
      (x.sectores||[]).filter(k=>k!=="vacaciones"||vacOK()).length ? el("span",{class:"row",style:"gap:4px;flex-wrap:wrap"}, x.sectores.filter(k=>k!=="vacaciones"||vacOK()).map(k=>el("span",{class:"pill sect39",text:"🏷️ "+(SECTORES39[k]||k)}))) : null,
      x.estado!=="activo" ? el("span",{class:"pill bad",text:`Baja ${fmtF(x.fechaBaja)}${x.bajaPor?" · por "+x.bajaPor:""}${x.motivoBaja?" · "+x.motivoBaja:""}`}) :
        el("span",{class:"row",style:"gap:6px"}, el("span",{class:"pill ok",text:"Activo"}), x.registraIngreso&&!x.dueno?el("span",{class:"pill",text:"Ficha"}):null, x.bloqueado?el("span",{class:"pill bad",text:"Bloqueado: asignar PIN"}):null)),
    acc);
}
/* 3.4: sucursal de la persona y horas esperadas (informativas, para comparar con lo trabajado). */
function editarSucHoras(x, recargar){
  const su = el("select",{"aria-label":"Sucursal"}, ...(SUCS.length ? SUCS : [{nombre:x.sucursal||"Palermo"}]).map(s=>el("option",{value:s.nombre,text:s.nombre+(s.incompleta&&s.incompleta.length?" (incompleta)":""),selected:s.nombre===(x.sucursal||"Palermo")})));
  const sd = (SUCS.find(z=>z.nombre===(x.sucursal||"Palermo"))||{}).dias || null;
  const ctr = editorContrato(x.horario ? Object.assign({}, x.horario, {dias: x.horario.dias || (x.contrato && x.contrato.dias) || sd}) : null, sd);
  const he = x.horasEsperadas||{}, sinHor = !x.horario && he.tipo==="semana";
  const hs = el("input",{type:"number",min:"0",max:"80",step:"0.5",value:sinHor?he.horas:"",placeholder:"Solo si no tiene horario fijo","aria-label":"Horas por semana"});
  const va = el("input",{type:"number",min:"0",max:"60",step:"1",value:x.vacacionesAnuales||"","aria-label":"Días de vacaciones por año"});
  const ok = el("button",{class:"btn primary",type:"button",text:"Guardar"});
  const m = modal(el("div",{class:"grid"}, el("h2",{text:"Contratación · "+x.nombre}), el("label",{class:"f"},"Sucursal",su),
    ctr.el,
    el("details",{open:sinHor||null}, el("summary",{text:"No tiene horario fijo (solo horas por semana)"}), el("label",{class:"f"},"Horas por semana",hs)),
    vacOK() ? el("label",{class:"f"},"Días de vacaciones por año (para el saldo)",va) : null,
    el("p",{class:"hint",text:"Con esto la app espera a la persona solo los días que le tocan, calcula su carga por día, semana y mes, y la compara con lo que ficha. Es informativo: no calcula pagos."}),
    el("div",{class:"row"}, ok, el("button",{class:"btn",type:"button",text:"Cancelar",onclick:()=>m.cerrar()}))));
  ok.onclick = async ()=>{
    const hor = ctr.valor(); if (hor && !ctr.completo()) return toast("Revisá la contratación: días, entrada y salida.");
    spinBtn(ok,"Guardando…");
    try{ recargar(await apiS("editarEmpleado", x.id, {sucursal:su.value, horario: hor, horasEsperadas: hor ? null : (Number(hs.value)>0 ? {tipo:"semana", horas:Number(hs.value)} : null), vacacionesAnuales: vacOK() ? (Number(va.value)>0 ? Number(va.value) : null) : (x.vacacionesAnuales||null)})); m.cerrar(); toast("✅ Contratación guardada"); }
    catch(e){ unspin(ok); toast(msgErr(e)); } };
}
/* 3.9t · Sectores de cada persona (los mismos del módulo «Jefes»). Es información de a qué sectores pertenece: no cambia permisos. */
const SECTORES39 = {finanzas:"Administración y Finanzas", clientes:"Clientes y pedidos", produccion:"Producción", ingresos:"Fichaje y horas / RRHH", vacaciones:"Vacaciones", rrhh:"Novedades RR. HH.", kpi:"KPIs comerciales", cierre:"Cierre diario", auditar:"Auditar", auditoria:"Registro de auditorías", acciones:"Acciones correctivas", historial:"Historial", personal:"Personal", config:"Configuración", otros:"Otros"};
function editarSectores(x, recargar){
  const checks = Object.keys(SECTORES39).filter(k=>k!=="vacaciones" || (VAC_ON && /^maria$/i.test(String(x.legajo||"")))).map(k=>{ const c=el("input",{type:"checkbox",value:k,checked:(x.sectores||[]).includes(k)||null}); return el("label",{class:"chk"},c," "+SECTORES39[k]); });
  const ok = el("button",{class:"btn primary",type:"button",text:"Guardar"});
  const m = modal(el("div",{class:"grid"}, el("h2",{text:"Sectores · "+x.nombre}), el("p",{class:"lead",text:"Marcá uno o varios sectores. Podés cambiarlos o quitarlos cuando quieras; queda registrado en el Historial. No cambia sus permisos de acceso."}),
    el("div",{class:"chkgrid"},checks), el("div",{class:"row"}, ok, el("button",{class:"btn",type:"button",text:"Cancelar",onclick:()=>m.cerrar()}))));
  ok.onclick = async ()=>{ spinBtn(ok,"Guardando…");
    try{ recargar(await apiS("editarEmpleado", x.id, {sectores: checks.map(l=>l.querySelector("input")).filter(c=>c.checked).map(c=>c.value)})); m.cerrar(); toast("✅ Sectores guardados"); }
    catch(e){ unspin(ok); toast(msgErr(e)); } };
}
function editarPermisos(x, recargar){
  const NOM = {finanzas:"Administración y Finanzas",clientes:"Clientes y pedidos",canjes:"Canjes (influencers)",ventasstock:"Ventas sin stock · prueba (Depósito)",produccion:"Producción",ingresos:"Fichaje y horas (jefes)",auditar:"Auditar",auditoria:"Registro de auditorías",acciones:"Acciones correctivas",kpi:"KPIs",historial:"Historial",cierre:"Cierre diario",rrhh:"Novedades RR. HH.",vacaciones:"Vacaciones (resolver solicitudes)",otros:"Otros",personal:"Personal (altas y bajas)",config:"Configuración"};
  const rol = el("select",{}, ...["empleado","responsable","admin"].map(r=>el("option",{value:r,text:{empleado:"Empleado",responsable:"Jefe / Responsable",admin:"Administración"}[r],selected:x.rol===r})));
  const checks = Object.keys(NOM).filter(k=>k!=="vacaciones" || (VAC_ON && /^maria$/i.test(String(x.legajo||"")))).map(k=>{ const c=el("input",{type:"checkbox",value:k,checked:x.permisos.includes(k)}); return el("label",{class:"chk"},c," "+NOM[k]); });
  const pers = el("input",{type:"checkbox",checked:x.permisosPersonalizados});
  const ok = el("button",{class:"btn primary",type:"button",text:"Guardar"});
  const m = modal(el("div",{class:"grid"}, el("h2",{text:"Rol y permisos · "+x.nombre}), el("label",{class:"f"},"Rol",rol),
    el("label",{class:"chk"},pers," Usar permisos personalizados (si no, los del rol)"), el("div",{class:"chkgrid"},checks),
    el("p",{class:"hint",text:"Principio de mínimo privilegio: habilitá solo lo necesario. Si cambia entre empleado y jefe, se genera un PIN nuevo con el largo correspondiente."}),
    el("div",{class:"row"}, ok, el("button",{class:"btn",type:"button",text:"Cancelar",onclick:()=>m.cerrar()}))));
  ok.onclick = async ()=>{ spinBtn(ok,"Guardando…");
    const permisos = pers.checked ? checks.map(l=>l.querySelector("input")).filter(c=>c.checked).map(c=>c.value) : null;
    try{ const r = await apiS("cambiarRol", x.id, rol.value, permisos); m.cerrar(); if (r.pinInicial) modal(el("div",{class:"grid"}, el("h2",{text:"PIN nuevo por cambio de nivel"}), el("div",{class:"big mono",text:r.pinInicial}))); else toast("✅ Permisos actualizados"); delete r.pinInicial; recargar(r); }
    catch(e){ unspin(ok); toast(msgErr(e)); } };
}
/* ===================== 3.4 · Fichaje del empleado: entrada y salida (varios pares por día), validación de ubicación en el servidor,
   fichaje manual cuando la ubicación no valida, entrada abierta de otro día, "Mis registros" y "Mis horas". =====================
   La ubicación se pide UNA vez, en el momento de tocar el botón; no hay seguimiento. La distancia y la hora las calcula el servidor. */
const estadoDiaTxt = {trabajado:"Trabajado", incompleto:"Incompleto", en_curso:"En curso", vacaciones:VAC_ON?"Vacaciones":"No se espera", libre:"No se espera", feriado:"Feriado", sin_fichaje:"Sin fichaje", previo:"Antes de usar la app (completo)"};
const estadoDiaCls = {trabajado:"ok", incompleto:"warn", en_curso:"", vacaciones:"ok", libre:"", feriado:"fer-l", sin_fichaje:"bad", previo:"ok"};
const hm = m => m==null ? "–" : Math.floor(Math.abs(m)/60)+":"+String(Math.abs(m)%60).padStart(2,"0");
const difTxt = m => m==null ? "–" : (m<0?"−":"+")+hm(m);
const paresTxt = P => (P||[]).map(p=>(p.extra?"🏠 ":"")+(p.entrada||"¿?")+"–"+(p.salida||(p.enCurso?"…":"¿?"))).join(" · ");   // 3.9zz11 · 🏠 = desde casa (horas extra)
/** Reinicia el cierre automático de la sesión de fichada (3 min sin uso). */
function vigilarF(body){ clearTimeout(F.t); F.t = setTimeout(()=>{ if (F.compartido){ if (body.isConnected) cerrarFichada(body); return; } finFichada(); body.textContent=""; vFichar(body); toast("Sesión de fichada cerrada"); }, 3*60*1000); }

/* j: jornada ya recibida junto con el login (ahorra una llamada); si no viene, se pide. */
async function jornada(body, j){
  vigilarF(body);
  if (!j){
    body.textContent=""; body.append(el("div",{class:"card empty"}, el("span",{class:"spin"})," Cargando…"));
    try{ j = await api("miJornada", F.token); }catch(e){ body.textContent="";
      if (F.compartido && !esAuth(e)) return body.append(el("div",{class:"card notice bad"}, msgErr(e)+" ", el("button",{class:"btn sm",type:"button",text:"Reintentar",onclick:()=>jornada(body)})));   // 3.9zz15 · sin bucle si falla la red
      if (F.compartido) limpiarSesion(); vFichar(body); return toast(msgErr(e)); }
  }
  F.j = j; fichando = false; clearTimeout(liberarT);   // pantalla nueva: el bloqueo anti doble toque es solo para la pantalla anterior
  body.textContent="";
  const card = el("div",{class:"card fichar"});
  // 3.9zz15 · Jurado: con la sesión ya abierta no se pide PIN, así que se muestra quién es y se puede salir si no es esa persona (equipo compartido)
  if (F.compartido) card.append(el("div",{class:"notice"}, `Estás como ${j.nombre}. `, el("button",{class:"btn sm",type:"button",text:"No soy yo · cerrar sesión",onclick:()=>{ finFichada(); salir("Sesión cerrada"); }})));
  card.append(el("h2",{text:`Hola, ${j.nombre.split(" ")[0]}`}), el("p",{class:"lead",text:`Hoy, ${fmtF(j.fecha)} · Sucursal ${j.sucursal.nombre}`}));
  // 3.9zj · cumpleaños: el cumpleañero ve su fiesta arriba; los cumples de la semana y el pedido de la fecha, abajo
  const cumpleOpts = { llamar:(fn,...a)=>api(fn, F.token, ...a), alCambiar:C=>{ F.j.cumple = C; jornada(body, F.j); }, vigilar:()=>vigilarF(body), nombre:j.nombre };
  if (j.cumple && j.cumple.mios) card.append(fiestaCumple(j.cumple.mios, j.nombre));
  // 3.9zm · llegadas tarde: explicar el motivo (y el certificado) o ver lo que resolvió RR. HH.
  { const bt = bloqueTardanzas39(j.tardanzas, { llamar:(fn,...a)=>api(fn, F.token, ...a), vigilar:()=>vigilarF(body), alListo:()=>{} }); if (bt) card.append(bt); }
  // Estado actual, grande y claro
  card.append(el("div",{class:"estado-actual "+(j.estado.tipo==="entrada"?"adentro":j.estado.tipo==="salida"?"afuera":"")}, el("span",{class:"k",text:"Estado actual"}), el("b",{text:j.estado.texto})));
  if (j.pares && j.pares.length) card.append(el("div",{class:"pares"}, el("span",{class:"k",text:"Hoy"}),
    el("span",{class:"mono",text:paresTxt(j.pares)}), j.minutosHoy || j.minutosExtraHoy ? el("b",{text:"Total "+horas(j.minutosHoy||0)+(j.minutosExtraHoy?` + 🏠 ${horas(j.minutosExtraHoy)} extra`:"")}) : null));
  if (j.contrato){ const c = j.contrato, M = c.mes || {};   // 3.7: su horario, lo de hoy y el avance del mes contra su carga
    card.append(el("div",{class:"contrato-hoy"},
      el("span",{class:"k",text:c.hoyLeToca ? `Hoy te toca de ${c.entrada} a ${c.salida} (${hm(c.minDia)} h)` : `Hoy no te toca · tu horario: ${c.diasTxt} de ${c.entrada} a ${c.salida}`}),
      c.hoyLeToca ? el("div",{class:"barra-hoy"}, el("i",{style:`width:${Math.min(100, Math.round((c.minutosHoy||0)/Math.max(1,c.minDia)*100))}%`})) : null,
      M.carga!=null ? el("span",{class:"hint",text:`Este mes: ${hm(M.trabajado)} h trabajadas de ${hm(M.carga)} h de tu carga (${M.diasCarga} días)${M.esperadoHastaHoy!=null?` · a hoy deberías llevar ${hm(M.esperadoHastaHoy)} h`:""}.`}) : null)); }
  if ((j.manualesPendientes||[]).length) card.append(el("div",{class:"notice warn",text:`✋ ${j.manualesPendientes.map(m=>`${m.tipo==="salida"?"Salida":"Entrada"} manual de las ${m.hora}`).join(" y ")}: pendiente de aprobación de un jefe.`}));
  const incompleta = (j.sucursal.incompleta||[]).length>0;
  if (incompleta) card.append(el("div",{class:"notice bad",text:`⚠️ Tu sucursal (${j.sucursal.nombre}) no tiene cargado: ${j.sucursal.incompleta.join(", ")}. Hasta que un jefe lo complete no se puede fichar con ubicación. Podés pedir un fichaje manual.`}));
  if (!j.habilitado) card.append(el("div",{class:"notice warn",text:"Tu usuario no está habilitado para fichar. Consultá con tu jefe."}));
  else if (j.abiertaAnterior) card.append(formAbierta(body, j.abiertaAnterior));
  else {
    const mk = tipo => { const b = el("button",{class:"btn fichar-btn "+tipo,type:"button",disabled:j.siguiente!==tipo,"aria-describedby":"fichar-ayuda"},
        el("span",{text:tipo==="entrada"?"🟢":"🏁"}), el("span",{text:tipo==="entrada"?"Fichar entrada":"Fichar salida"}));
      b.onclick = ()=>pulsarFichar(body, tipo, [bE,bS]); return b; };
    const bE = mk("entrada"), bS = mk("salida");
    card.append(el("div",{class:"fbtns"}, bE, bS),
      el("p",{class:"aviso",id:"fichar-ayuda",text: j.siguiente==="entrada" ? "Te toca fichar la ENTRADA." : "Te toca fichar la SALIDA."}),
      el("p",{class:"aviso",text:"📍 Al tocar el botón se pide la ubicación del teléfono una sola vez, para validar que estés en tu sucursal."+(j.fotoObligatoria?" 📷 Después te sacás la foto.":"")}),
      botonProbar(body));
    if (incompleta) card.append(el("button",{class:"btn",type:"button",text:"✋ Solicitar fichaje manual",onclick:()=>formManual(body, j.siguiente, {motivo:"sucursal_incompleta", sucursal:j.sucursal.nombre, faltan:j.sucursal.incompleta}, null)}));
  }
  if (VAC_ON && j.vacacionesNovedades && j.vac) card.append(el("div",{class:"notice ok"}, `📬 ${j.vacacionesNovedades===1?"Tenés 1 solicitud de vacaciones resuelta":"Tenés "+j.vacacionesNovedades+" solicitudes de vacaciones resueltas"}. `, el("button",{class:"btn sm",type:"button",text:"Ver",onclick:()=>{ clearTimeout(F.t); location.hash="#/empleados/vacaciones"; }})));
  if (j.habilitado && !j.abiertaAnterior) estadoPermisoGeo().then(p=>{ if (!card.isConnected) return;
    const amb = entornoGeo();
    if (p==="denied" || amb.webview || amb.iframe) bloqueAyudaGeo({error: amb.webview?"no_soportado":"sin_permiso", amb}, true, g=>{ if (g.error) return toast("La ubicación sigue sin responder: probá de nuevo."); toast("✅ Ubicación habilitada. Ya podés fichar."); jornada(body, F.j); }).then(b=>{ if (card.isConnected) card.insertBefore(b, card.querySelector(".fbtns")); });
    else if (p==="prompt" && !lsGet("hb36_geo_ok")) card.insertBefore(el("div",{class:"notice",text:"📍 La primera vez el teléfono te va a preguntar por la ubicación: elegí «Permitir» (o «Mientras se usa la app»). Si querés, probala antes con «Probar mi ubicación»."}), card.querySelector(".fbtns"));
  });
  if (j.cumple) card.append(bloqueCumple(Object.assign({}, j.cumple, {mios:null}), cumpleOpts));
  card.append(el("div",{class:"row"},
    el("button",{class:"btn",type:"button",text:"⏱️ Mis horas",onclick:()=>misHoras(body)}),
    el("button",{class:"btn olvido28",type:"button",text:"🕒 Me olvidé de fichar",onclick:()=>misRegistros(body)}),
    VAC_ON && j.vac ? el("button",{class:"btn",type:"button",text:"🏖️ Mis vacaciones",onclick:()=>{ clearTimeout(F.t); location.hash="#/empleados/vacaciones"; }}) : null,
    el("span",{class:"spacer"}), F.compartido ? el("button",{class:"btn",type:"button",text:"Terminar y cerrar sesión",onclick:()=>{ finFichada(); salir("Sesión cerrada"); }}) : null,
    el("button",{class:"btn",type:"button",text:F.compartido?"Ir al inicio":"Terminar",onclick:()=>cerrarFichada(body)})));
  body.append(card);
  bloqueHorasMes(card, j, body);   // 3.9zz21 · horas totales del mes, felicitación y «Bonus Extra»
  // 3.9zz15 · Empleado con módulos: sus secciones habilitadas, acá mismo (sin pasar por «Jefes y Administración»)
  if (F.compartido && S.user){ const mods = MODULOS.filter(m=>m.perm && puedeVer(m));
    if (mods.length) body.append(el("div",{class:"card"}, el("h2",{text:"Tus secciones"}),
      el("div",{class:"mods"}, ...mods.map((m,i)=>tarjetaMod(m, i+1, S.resumen||null, false))))); }
}
/* Entrada abierta de un día anterior: antes de fichar hoy hay que decir a qué hora fue la salida (lo aprueba un jefe). */
function formAbierta(body, ab){
  const h = el("input",{type:"time",value:"18:00","aria-label":"Hora de salida"}), m = el("input",{type:"text",maxlength:"300",placeholder:"Motivo (ej.: me fui sin fichar la salida)","aria-label":"Motivo"});
  const b = el("button",{class:"btn primary",type:"submit",text:"Enviar y seguir"});
  return el("form",{class:"notice warn abierta",onsubmit:async e=>{ e.preventDefault(); if (m.value.trim().length<3) return toast("Contá brevemente el motivo."); spinBtn(b,"Enviando…");
      try{ const r = await api("solicitarCorreccion", F.token, {fecha:ab.fecha, tipo:"salida", horaPropuesta:h.value, motivo:m.value});
        toast(r && r.auto ? "✅ Listo: tu salida quedó cargada. Ya podés fichar." : "📨 Enviada: la revisa un jefe."+(r && r.motivoNoAuto ? " ("+r.motivoNoAuto.replace(/: lo revisa un jefe\.?$/,"")+")" : "")+" Ya podés fichar."); jornada(body); }
      catch(x){ unspin(b); toast(msgErr(x)); } }},
    el("b",{text:`⚠️ Tenés una entrada abierta del ${fmtF(ab.fecha)} a las ${ab.hora} sin salida.`}),
    el("span",{text:"Para fichar hoy, indicá a qué hora saliste ese día. Si es un olvido de los últimos días, se ajusta solo; si no, lo revisa un jefe. Queda registrado."}),
    el("div",{class:"grid2"}, el("label",{class:"f"},"Hora de salida",h), el("label",{class:"f"},"Motivo",m)), b);
}
/* Aviso del primer uso (una vez por persona y teléfono). El botón «Entendido» pide la ubicación EN EL MISMO TOQUE (gesto de la persona). */
const claveAviso = () => "hb34_geo_"+((S.user&&S.user.legajo)||F.nombre||"");
function avisoPrimerUso(texto, alAceptar, alCancelar){
  const m = modal(el("div",{class:"grid"}, el("div",{class:"lockicon",text:"📍"}), el("h2",{text:"Antes de fichar"}),
    el("p",{style:"margin:0;font-size:15.5px",text:texto||"Usamos la ubicación del teléfono solo en el momento de fichar, para validar que estés en tu sucursal."}),
    el("ul",{class:"pasos"}, el("li",{text:"Se toma una sola vez, cuando tocás «Fichar». No hay seguimiento."}), el("li",{text:"Enseguida el teléfono te pregunta si permitís la ubicación: elegí «Permitir» (o «Mientras se usa la app»)."}), el("li",{text:"La distancia y la hora las calcula el servidor. Tu ubicación solo la ven los jefes."})),
    el("div",{class:"row"}, el("button",{class:"btn primary",type:"button",text:"Entendido",onclick:()=>{ const pGeo = ubicacion(); lsSet(claveAviso(),1); m.cerrar(); alAceptar(pGeo); }}),
      el("button",{class:"btn",type:"button",text:"Cancelar",onclick:()=>{ m.cerrar(); alCancelar(); }}))), {cerrable:false});
}
let fichando = false, liberarT = null;
/* Un toque: la ubicación se pide en ese mismo instante (sin await antes) → validación en el servidor → foto → registro. */
function pulsarFichar(body, tipo, botones){
  if (fichando) return; fichando = true;
  botones.forEach(b=>b.disabled=true);
  const liberar = ()=>{ clearTimeout(liberarT); liberarT = setTimeout(()=>{ fichando=false; botones.forEach(b=>{ if (b.isConnected) b.disabled = !(F.j && F.j.siguiente===(b.classList.contains("salida")?"salida":"entrada")); }); }, 4000); };
  if (lsGet(claveAviso())) return seguirFichar(body, tipo, ubicacion(), botones.find(b=>b.classList.contains(tipo))).finally(liberar);
  avisoPrimerUso(F.j && F.j.avisoUbicacion, pGeo=>seguirFichar(body, tipo, pGeo, botones.find(b=>b.classList.contains(tipo))).finally(liberar), liberar);
}
async function seguirFichar(body, tipo, pGeo, boton){
  if (boton) spinBtn(boton, "Obteniendo ubicación…");
  const geo = await pGeo;
  if (boton && boton.isConnected) unspin(boton);
  if (geo.error) return pantallaRechazo(body, tipo, {motivo:geo.error, codigo:geo.codigo}, geo);
  let v; try{ v = await api("verificarUbicacion", F.token, tipo, geo); }
  catch(e){ return errorFichada(body, tipo, e, geo); }
  if (!v.ok) return pantallaRechazo(body, tipo, v, geo);
  pasoFoto(body, tipo, geo, v);   // 3.9zz10 · la foto es siempre obligatoria
}
/* «Probar mi ubicación»: pide la ubicación y la valida contra la sucursal SIN registrar ningún fichaje. */
function botonProbar(body){
  const out = el("div",{class:"probar-out",role:"status","aria-live":"polite"});
  const b = el("button",{class:"btn",type:"button",text:"📡 Probar mi ubicación",onclick:()=>{
    const pGeo = ubicacion();   // en el mismo toque
    spinBtn(b,"Buscando tu ubicación…"); out.textContent="";
    pGeo.then(resultado);
  }});
  const resultado = async geo=>{
      out.textContent="";
      if (geo.error){ unspin(b); out.append(await bloqueAyudaGeo(geo, true, resultado)); const n = out.querySelector("geolocation"); if (n) setTimeout(()=>n.scrollIntoView({block:"center", behavior:"smooth"}), 50); return; }
      let v; try{ v = await api("probarUbicacion", F.token, geo); }catch(e){ unspin(b); out.append(el("div",{class:"notice bad",text:"📍 La ubicación del teléfono funciona, pero no pudimos consultar al servidor: "+msgErr(e)})); return; }
      unspin(b);
      const prec = geo.acc!=null ? ` · precisión ±${Math.round(geo.acc)} m` : "";
      if (v.ok) out.append(el("div",{class:"notice ok",text:`✅ La ubicación funciona: estás a ${v.distancia} m de ${v.sucursal} (radio ${v.radio} m${prec}). Ya podés fichar. No se registró nada.`}));
      else if (v.motivo==="fuera") out.append(el("div",{class:"notice warn",text:`📍 La ubicación funciona, pero estás a ${Number(v.distancia).toLocaleString("es-AR")} m de ${v.sucursal} (hace falta estar a menos de ${v.radio} m${prec}). No se registró nada.`}));
      else if (v.motivo==="precision") out.append(el("div",{class:"notice warn",text:`📍 La ubicación funciona, pero es poco precisa (±${v.precision} m; se necesita ${v.precisionMax||100} m o menos). Activá «precisión alta» y acercate a una ventana.`}));
      else if (v.motivo==="sucursal_incompleta") out.append(el("div",{class:"notice warn",text:`📍 La ubicación funciona, pero a ${v.sucursal} le falta cargar: ${(v.faltan||[]).join(", ")}. Avisá a un jefe.`}));
      else out.append(el("div",{class:"notice warn",text:"📍 La ubicación funciona, pero no se pudo validar contra la sucursal."}));
  };
  return el("div",{class:"probar"}, b, out);
}
/* Ayuda según el caso: permiso bloqueado (1), GPS apagado / sin señal (2), tiempo agotado (3), navegador interno de otra app, iframe, página no segura. */
async function bloqueAyudaGeo(geo, corto, alUbicar){
  const amb = geo.amb || entornoGeo(), perm = await estadoPermisoGeo();
  const box = el("div",{class:"notice "+(geo.error==="tiempo_agotado"?"warn":"bad")+" ayuda-geo"});
  const pasos = L => el("ol",{class:"pasos"}, ...L.map(t=>el("li",{text:t})));
  const urlApp = location.origin + location.pathname;
  if (amb.webview || geo.error==="no_soportado"){
    box.append(el("b",{text:"Estás usando el navegador interno de otra app (Instagram, Facebook, WhatsApp…). Ahí la ubicación no funciona."}),
      pasos(["Abrí la app en Chrome con el botón de abajo (o con el menú ⋮ → «Abrir en el navegador»).", "Ahí tocá «Fichar» y elegí «Permitir» cuando pregunte por la ubicación."]),
      el("div",{class:"row"}, amb.android ? el("a",{class:"btn primary",href:"intent://"+location.host+location.pathname+"#Intent;scheme=https;package=com.android.chrome;end",text:"Abrir en Chrome"}) : null,
        el("button",{class:"btn",type:"button",text:"📋 Copiar enlace",onclick:()=>copiarTexto(urlApp)})));
    return box;
  }
  if (amb.iframe){
    box.append(el("b",{text:"La app está abierta dentro de otra página (un marco), que bloquea la ubicación."}),
      el("div",{class:"row"}, el("a",{class:"btn primary",href:urlApp,target:"_blank",rel:"noopener",text:"Abrir en pestaña propia"}), el("button",{class:"btn",type:"button",text:"📋 Copiar enlace",onclick:()=>copiarTexto(urlApp)})));
    return box;
  }
  if (geo.error==="inseguro"){ box.append(el("b",{text:"La página no está abierta con una dirección segura (https), y así el teléfono no da la ubicación."}), el("a",{class:"btn primary",href:urlApp.replace(/^http:/,"https:"),text:"Abrir la dirección segura"})); return box; }
  if (geo.error==="sin_permiso"){
    box.append(el("b",{text: perm==="denied" ? "La ubicación está BLOQUEADA para esta página: por eso el teléfono no te muestra el pedido de permiso." : "Se rechazó el permiso de ubicación."}));
    const nativo = botonGeoNativo(alUbicar);
    if (nativo) box.append(el("div",{class:"geo-nativo"}, el("span",{text:"👉 Tocá este botón de Chrome y elegí «Permitir»: vuelve a habilitar la ubicación sin entrar a la configuración."}), nativo),
      el("p",{class:"hint",style:"margin:0",text:"Si no aparece la opción, seguí estos pasos:"}));
    if (amb.ios) box.append(pasos(["Ajustes → Privacidad y seguridad → Localización: activala.", "En la lista, elegí Safari (o la app instalada) → «Al usar la app» y activá «Ubicación exacta».", "Volvé acá y tocá «Reintentar»."]));
    else box.append(pasos(perm==="denied" ? ["En Chrome tocá el candado 🔒 (o el ícono de ajustes) a la izquierda de la dirección → Permisos → Ubicación → Permitir.", "Si sigue sin andar: Ajustes del celular → Apps → Chrome → Permisos → Ubicación → «Permitir solo mientras se usa la app».", "Si usás la app instalada en la pantalla de inicio: el permiso es de Chrome, no de la app (por eso «Hey Blackk» no aparece en Permisos). Abrí Chrome → menú ⋮ → Configuración → Configuración de sitios → Ubicación → buscá «"+location.host+"» → Permitir.", "Volvé acá, recargá la página y tocá «Reintentar»."]
      : ["Tocá «Reintentar» y, cuando el teléfono pregunte, elegí «Permitir».", "Si no aparece el pedido: tocá el candado 🔒 de la barra de dirección → Permisos → Ubicación → Permitir.", "Si tampoco: Ajustes del celular → Apps → Chrome → Permisos → Ubicación → «Permitir solo mientras se usa la app» (si Chrome no tiene permiso del celular, la página no puede ni preguntar).", "Si usás la app instalada en la pantalla de inicio: el permiso es de Chrome, no de la app. En Chrome: menú ⋮ → Configuración → Configuración de sitios → Ubicación → «"+location.host+"» → Permitir."]));
  } else if (geo.error==="no_disponible"){
    box.append(el("b",{text:"El GPS del teléfono está apagado o no encuentra señal."}),
      pasos(["Bajá el panel de notificaciones y activá «Ubicación» (GPS).", "Si tu teléfono lo ofrece, activá «Precisión de ubicación» / «ubicación precisa».", "Tocá «Reintentar»."]));
  } else {
    box.append(el("b",{text:"El teléfono tardó demasiado en encontrar tu ubicación."}),
      pasos(["Revisá que la ubicación (GPS) esté activada en el panel de notificaciones.", "Acercate a una ventana o a la puerta del local y esperá unos segundos.", "Tocá «Reintentar»."]));
  }
  if (!corto && perm) box.append(el("p",{class:"aviso",style:"margin:6px 0 0",text:"Estado del permiso en este navegador: "+({granted:"permitido",prompt:"pregunta cada vez",denied:"bloqueado"}[perm]||perm)+"."}));
  return box;
}
/* Botón nativo de ubicación de Chrome (<geolocation>, Chrome 144+). Es el único modo de que una página vuelva a pedir un permiso
   que quedó bloqueado: el navegador muestra su propio botón y, al tocarlo, ofrece re-habilitar la ubicación. */
function botonGeoNativo(alUbicar){
  if (!("HTMLGeolocationElement" in window) || typeof alUbicar !== "function") return null;
  const g = document.createElement("geolocation");
  g.setAttribute("accuracymode","precise");
  g.className = "geo-el";
  g.addEventListener("location", e=>{ const t = e.target;
    if (t.position){ lsSet("hb36_geo_ok",1); alUbicar({lat:t.position.coords.latitude, lng:t.position.coords.longitude, acc:t.position.coords.accuracy}); }
    else if (t.error) alUbicar({error: t.error.code===1?"sin_permiso":t.error.code===3?"tiempo_agotado":"no_disponible", codigo:t.error.code, amb:entornoGeo()}); });
  return g;
}
function copiarTexto(t){ try{ navigator.clipboard.writeText(t).then(()=>toast("Enlace copiado. Pegalo en Chrome."), ()=>toast(t)); }catch(e){ toast(t); } }
/* Ubicación que no valida: mensaje claro + reintentar + fichaje manual con motivo (lo aprueba un jefe). */
function pantallaRechazo(body, tipo, v, geo){
  vigilarF(body);
  body.textContent="";
  const card = el("div",{class:"card fichar rechazo"});
  const titulo = { fuera:`Estás a ${v.distancia!=null ? v.distancia.toLocaleString("es-AR") : "?"} metros de la sucursal`, precision:"La ubicación del teléfono es poco precisa",
    sucursal_incompleta:"Tu sucursal no tiene la ubicación completa", sin_permiso:"Falta el permiso de ubicación", no_disponible:"El GPS está apagado o sin señal", tiempo_agotado:"Se agotó el tiempo para ubicarte",
    no_soportado:"Este navegador no da la ubicación", inseguro:"Abrí la app con la dirección segura" }[v.motivo] || "No se pudo validar la ubicación";
  const errGeo = ["sin_permiso","no_disponible","tiempo_agotado","no_soportado","inseguro"].includes(v.motivo);
  card.append(el("div",{class:"bigok",text:v.motivo==="fuera"?"📏":"📍"}), el("h2",{text:titulo}));
  if (v.motivo==="fuera") card.append(el("p",{class:"lead",text:`Para fichar tenés que estar a menos de ${v.radio} m de ${v.sucursal}. El fichaje no se registró.`}));
  else if (v.motivo==="precision") card.append(el("p",{class:"lead",text:`El GPS marca con un margen de ±${v.precision} m (se necesita ${v.precisionMax||100} m o menos). El fichaje no se registró.`}),
    el("ol",{class:"pasos"}, ...["Activá la ubicación con «precisión alta» (o «ubicación precisa»).", "Acercate a una ventana o a la puerta del local y esperá unos segundos.", "Tocá «Reintentar»."].map(t=>el("li",{text:t}))));
  else if (v.motivo==="sucursal_incompleta") card.append(el("p",{class:"lead",text:`A ${v.sucursal} le falta: ${(v.faltan||[]).join(", ")}. Avisá a un jefe para que lo complete. Mientras tanto podés pedir un fichaje manual.`}));
  else if (errGeo){ card.append(el("p",{class:"lead",text:"Sin ubicación el fichaje no se registra. Seguí estos pasos:"})); bloqueAyudaGeo(geo||v, false, g=>seguirFichar(body, tipo, Promise.resolve(g), null)).then(b=>card.insertBefore(b, filaBtns)); }
  const reintentar = el("button",{class:"btn primary big-btn",type:"button",text:"Reintentar",onclick:()=>{
    const pGeo = ubicacion();   // se vuelve a pedir en este mismo toque
    seguirFichar(body, tipo, pGeo, reintentar);
  }});
  const filaBtns = el("div",{class:"row",style:"justify-content:center"},
    v.motivo!=="sucursal_incompleta" ? reintentar : null,
    el("button",{class:"btn big-btn",type:"button",text:"✋ Solicitar fichaje manual",onclick:()=>formManual(body, tipo, v, geo)}),
    el("button",{class:"btn",type:"button",text:"Volver",onclick:()=>jornada(body)}));
  card.append(filaBtns);
  if (errGeo) card.append(botonProbar(body));
  body.append(card);
}
function formManual(body, tipo, v, geo){
  vigilarF(body);
  body.textContent="";
  const m = el("textarea",{maxlength:"300",placeholder:"Ej.: estoy en el local, el GPS marca a otra cuadra","aria-label":"Motivo",required:true});
  const b = el("button",{class:"btn fichar-btn "+tipo,type:"submit",text:`Enviar ${tipo} manual`});
  // 3.9zz10 · El fichaje manual también lleva foto sacada en el momento
  let foto = null; const prev = el("div",{});
  const bFoto = el("button",{class:"btn",type:"button",text:"📸 Sacar la foto (obligatoria)"});
  bFoto.onclick = async ()=>{ spinBtn(bFoto,"Abriendo la cámara…"); const f = await fotoEnVivo(); unspin(bFoto); if (!f) return; foto = f; prev.textContent=""; prev.append(el("img",{src:f,alt:"Tu foto",class:"selfie"})); bFoto.textContent="📸 Sacar otra foto"; };
  body.append(el("form",{class:"card fichar",onsubmit:async e=>{ e.preventDefault(); if (m.value.trim().length<5) return toast("Contá brevemente el motivo."); if (!foto) return toast("Sacate la foto para enviar el fichaje manual."); spinBtn(b,"Enviando…");
      const g = Object.assign({}, geo && !geo.error ? geo : (geo||{error:"no_disponible"}), { ua: navigator.userAgent.slice(0,120), fotoOrigen: "camara", tactil: (navigator.maxTouchPoints||0) > 1 });
      try{ const r = await api("solicitarFichajeManual", F.token, tipo, m.value, g, foto);
        body.textContent="";
        body.append(el("div",{class:"card fichar done "+tipo}, el("div",{class:"bigok",text:"✋"}), el("h2",{text:`${tipo==="entrada"?"Entrada":"Salida"} manual enviada`}),
          el("div",{class:"big mono",text:r.hora.slice(0,5)}), el("p",{class:"lead",text:`${fmtF(r.fecha)} · hora del servidor · ${r.sucursal}`}),
          el("p",{class:"lead",text:"Queda pendiente: un jefe la aprueba o la rechaza. Si la rechaza, vas a ver el motivo en «Mis registros»."}),
          el("button",{class:"btn primary",type:"button",text:"Listo",onclick:()=>jornada(body)})));
      }catch(x){ unspin(b); errorFichada(body, tipo, x, geo); } }},
    el("h2",{text:`Fichaje manual de ${tipo}`}),
    el("p",{class:"lead",text:"Se registra la hora del servidor de este momento y queda pendiente de aprobación de un jefe."}),
    el("label",{class:"f"},"Motivo (obligatorio)",m), bFoto, prev, b, el("button",{class:"btn",type:"button",text:"Cancelar",onclick:()=>jornada(body)})));
  setTimeout(()=>m.focus(),60);
}
/* Paso de la foto (si la configuración la exige): la cámara se abre con un toque propio de la persona. */
function pasoFoto(body, tipo, geo, v){
  vigilarF(body);
  body.textContent="";
  const b = el("button",{class:"btn fichar-btn "+tipo+" foto-btn",type:"button"}, el("span",{text:"📸"}), el("span",{text:"Sacar la foto"}));
  b.onclick = async ()=>{ spinBtn(b,"Abriendo la cámara…"); const foto = await fotoEnVivo(); if (!foto){ unspin(b); return; } confirmarFichada(body, tipo, geo, foto); };
  body.append(el("div",{class:"card fichar"}, el("div",{class:"bigok",text:"✅"}), el("h2",{text: v.casa ? "🏠 Fichada desde casa" : `Ubicación validada en ${v.sucursal}`}),
    v.casa ? el("p",{class:"notice ok",text:"Este tramo se registra como trabajo desde casa y cuenta como HORAS EXTRA."}) : null,
    el("p",{class:"lead",text:`Ahora sacate la foto para registrar tu ${tipo}.`}), b,
    el("button",{class:"btn",type:"button",text:"Cancelar",onclick:()=>jornada(body)})));
}
function confirmarFichada(body, tipo, geo, foto){
  body.textContent="";
  const b = el("button",{class:"btn fichar-btn "+tipo,type:"button",text:"Confirmar "+tipo});
  const otra = el("button",{class:"btn",type:"button",text:"Sacar otra foto",onclick:async()=>{ spinBtn(otra,"Abriendo la cámara…"); const f2 = await fotoEnVivo(); unspin(otra); if (f2) confirmarFichada(body, tipo, geo, f2); }});
  body.append(el("div",{class:"card fichar"}, el("h2",{text:"Confirmá tu "+tipo}), el("img",{src:foto,alt:"Tu foto",class:"selfie"}), b, otra,
    el("button",{class:"btn",type:"button",text:"Cancelar",onclick:()=>jornada(body)})));
  b.onclick = ()=>{ spinBtn(b,"Registrando…"); enviarFichada(body, tipo, geo, foto, b); };
}
async function enviarFichada(body, tipo, geo, foto, boton){
  geo.ua = navigator.userAgent.slice(0,120); geo.fotoOrigen = "camara"; geo.tactil = (navigator.maxTouchPoints||0) > 1;   // 3.9zz10 · la foto salió de la cámara de la app
  try{
    const r = await api("registrarFichada", F.token, tipo, foto, geo);
    body.textContent="";
    body.append(el("div",{class:"card fichar done "+tipo},
      el("div",{class:"bigok",text:"✅"}), el("h2",{text:(tipo==="entrada"?"Entrada":"Salida")+" registrada"}),
      el("div",{class:"big mono",text:r.hora.slice(0,5)}), el("p",{class:"lead",text:fmtF(r.fecha)+" · hora del servidor · "+r.sucursal}),
      r.casa ? el("p",{class:"notice ok",text:"🏠 Desde casa: cuenta como horas extra"+(r.fotoGuardada?" · 📷 foto guardada":"")}) : r.precisionBaja ? el("p",{class:"notice warn",text:"El GPS tenía poca precisión: el registro queda «para revisar» por un jefe."}) : el("p",{class:"lead",text:"📍 Ubicación validada en tu sucursal"+(r.fotoGuardada?" · 📷 foto guardada":"")}),
      tipo==="salida" || r.minutosHoy ? el("p",{class:"lead",text:"⏱️ Hoy llevás "+horas(r.minutosHoy||0)+(r.minutosExtraHoy?` (${horas(r.minutosExtraHoy)} de horas extra)`:"")}) : null,
      r.tardanza ? el("div",{class:"tard39-c"}, el("h3",{text:`⏰ Llegaste ${r.tardanza.minutos} min tarde`}), el("p",{class:"hint",text:`Tu horario es ${r.tardanza.horario}. Contanos qué pasó: va directo a RR. HH.`}),
        formTardanza39(Object.assign({ respuesta:"pendiente" }, r.tardanza), { llamar:(fn,...a)=>api(fn, F.token, ...a), vigilar:()=>vigilarF(body), alListo:()=>{} })) : null,
      el("button",{class:"btn primary",type:"button",text:"Listo",onclick:()=>cerrarFichada(body)})));
    if (r.tardanza) vigilarF(body);   // 3.9zm · con llegada tarde no se cierra a los 20 s: tiene que poder contestar
    else setTimeout(()=>{ if (F.token && body.querySelector(".fichar.done")) cerrarFichada(body); }, 20000);
  }catch(e){ if (boton) unspin(boton); errorFichada(body, tipo, e, geo); }
}
function errorFichada(body, tipo, e, geo){
  const msg = String(e && e.message || "");
  const dup = /^DUP:(\w+):(.+)$/.exec(msg);
  if (dup){ body.textContent="";
    body.append(el("div",{class:"card notice warn",text: dup[1]==="entrada" ? `Ya tenés una entrada registrada a las ${dup[2].slice(0,5)}. Ahora te toca fichar la salida.` : `Ya registraste la salida a las ${dup[2].slice(0,5)}. Para volver a fichar, primero fichá una nueva entrada.`}));
    return setTimeout(()=>jornada(body),2800); }
  if (/^GEO:/.test(msg)){ let v={motivo:"no_disponible"}; try{ v = JSON.parse(msg.slice(4)); }catch(x){} return pantallaRechazo(body, tipo, v, geo); }
  if (/^RAPIDO:/.test(msg)) return toast(msg.slice(7));
  if (/^ABIERTA:/.test(msg)) return jornada(body);
  if (esAuth(e)){ if (F.compartido) limpiarSesion(); toast("La sesión venció. Volvé a identificarte."); body.textContent=""; return vFichar(body); }
  toast("No se registró: "+msgErr(e));
}
async function misRegistros(body){
  vigilarF(body);
  body.textContent=""; let L=[], Sol=[];
  try{ [L, Sol] = await Promise.all([api("misIngresos", F.token), api("misSolicitudes", F.token)]); }catch(e){ return toast(msgErr(e)); }
  const tb = el("tbody");
  L.forEach(x=>tb.append(el("tr",{}, el("td",{class:"mono",text:fmtF(x.fecha)}), el("td",{text:x.tipo==="salida"?"Salida":"Entrada"}),
    el("td",{class:"mono",text:(x.horaCorregida? x.horaCorregida+" (corr.)" : (x.hora||"").slice(0,5))}),
    el("td",{},el("span",{class:"pill "+(x.estado==="valido"?"ok":x.estado==="revisar"?"warn":""),text:x.estado})), el("td",{text:x.origen==="autocorreccion"?"Olvido (cargado por vos)":x.modo==="manual"?"Manual":x.modo==="correccion"?"Corrección":"Automático"}))));
  if (!L.length) tb.append(el("tr",{},el("td",{colspan:"5",class:"empty",text:"Todavía no tenés fichajes."})));
  const ts = el("tbody");
  Sol.forEach(c=>ts.append(el("tr",{}, el("td",{class:"mono",text:fmtF(c.fecha)}), el("td",{text:(c.clase==="manual"?"Fichaje manual · ":"Corrección · ")+(c.tipo==="salida"?"salida":"entrada")}),
    el("td",{class:"mono",text:c.hora}), el("td",{}, el("span",{class:"pill "+(c.estado==="aprobada"?"ok":c.estado==="rechazada"?"bad":"warn"),text:c.auto?"ajustado solo":c.estado})), el("td",{text:c.comentario?("Motivo del rechazo: "+c.comentario):c.motivoNoAuto?(c.motivo+" · "+c.motivoNoAuto):c.motivo}))));
  if (!Sol.length) ts.append(el("tr",{},el("td",{colspan:"5",class:"empty",text:"Sin solicitudes."})));
  const ayer = fechaLocal(new Date(Date.now()-864e5));
  const f = el("input",{type:"date",value:ayer,max:hoy()}), t = el("select",{}, el("option",{value:"salida",text:"Salida"}), el("option",{value:"entrada",text:"Entrada"}));
  const h = el("input",{type:"time",value:"17:00"}), m = el("input",{type:"text",maxlength:"300",placeholder:"Ej.: me olvidé de fichar la salida"});
  const b = el("button",{class:"btn primary",type:"submit",text:"Guardar la hora"});
  // 3.9zz28 · Pedido de María: si te olvidaste de fichar, cargás la hora y se ajusta sola (sin pasar por RR. HH.)
  body.append(el("form",{class:"card olvido28-card",onsubmit:async e=>{ e.preventDefault(); if (m.value.trim().length<3) return toast("Contá brevemente qué pasó."); spinBtn(b,"Guardando…");
        try{ const r = await api("solicitarCorreccion", F.token, {fecha:f.value, tipo:t.value, horaPropuesta:h.value, motivo:m.value});
          toast(r && r.auto ? `✅ Listo: tu ${t.value} de las ${h.value} quedó cargada.` : "📨 Enviada: esta la revisa un jefe."+(r && r.motivoNoAuto ? " "+r.motivoNoAuto : "")); misRegistros(body); }
        catch(x){ unspin(b); toast(msgErr(x)); } }},
      el("h2",{text:"🕒 ¿Te olvidaste de fichar?"}),
      el("p",{class:"lead",text:"Cargá la hora real de la entrada o salida que te olvidaste y se ajusta sola, si es de los últimos 3 días y está dentro de tu horario. Lo de hoy fichalo en el momento con la app; si no, lo revisa un jefe. Cambiar un fichaje que ya existe también lo revisa un jefe. Todo queda registrado."}),
      el("div",{class:"grid2"}, el("label",{class:"f"},"¿Qué te olvidaste?",t), el("label",{class:"f"},"Día",f), el("label",{class:"f"},"Hora real",h)), el("label",{class:"f"},"Qué pasó",m),
      el("div",{class:"row"}, b, el("button",{class:"btn",type:"button",text:"Volver",onclick:()=>jornada(body)}))));
  body.append(el("div",{class:"card"}, el("h2",{text:"Mis últimos fichajes"}),
      el("div",{class:"tablewrap"}, el("table",{class:"compact"}, el("thead",{},el("tr",{}, ...["Fecha","Tipo","Hora","Estado","Modo"].map(x=>el("th",{text:x})))), tb))),
    el("div",{class:"card"}, el("h2",{text:"Mis correcciones"}), el("div",{class:"tablewrap"}, el("table",{class:"compact"}, el("thead",{},el("tr",{}, ...["Fecha","Pedido","Hora","Estado","Detalle"].map(x=>el("th",{text:x})))), ts))));
}
/* 3.9zz21 · Pedido de María: al fichar, cada persona ve cuántas horas TOTALES lleva en el mes, si cumplió lo pactado (felicitación)
   y si lo superó («Bonus Extra»), con acceso al detalle de horas totales y horas de más. Solo lectura (resumenHoras propias).
   Horas de más = lo trabajado por encima de lo pactado en los días que fichó (diferencia positiva) + horas extra desde casa.
   Es un reconocimiento informativo: no calcula pagos. */
async function bloqueHorasMes(card, j, body){
  const box = el("div",{class:"horas-mes cargando","aria-live":"polite"}, el("span",{class:"spin"})," Sumando tus horas del mes…");
  const fila = card.querySelector(".row:last-of-type");
  if (fila) card.insertBefore(box, fila); else card.append(box);
  const mes = hoy().slice(0,7);
  let r; try{ r = await api("resumenHoras", F.token, {desde: mes+"-01", hasta: hoy()}); }catch(e){ box.remove(); return; }
  if (!box.isConnected) return;
  const e = r && r.empleados && r.empleados[0];
  if (!e){ box.remove(); return; }
  const extraCasa = e.totalExtra||0, total = (e.total||0) + extraCasa;
  const M = (j.contrato && j.contrato.mes) || {};
  const carga = e.cargaMes && e.cargaMes.minutos!=null ? e.cargaMes.minutos : (M.carga!=null ? M.carga : null);
  const alDiaRef = M.esperadoHastaHoy!=null ? M.esperadoHastaHoy : (e.esperado!=null ? e.esperado : null);
  const deMas = Math.max(0, e.diferencia||0) + extraCasa;
  const cumplioMes = carga!=null && carga>0 && (e.total||0) >= carga;
  const alDia = alDiaRef!=null && (e.total||0) >= alDiaRef;
  const nombreMes = new Date().toLocaleDateString("es-AR",{month:"long"});
  let tipo = "", titulo = "", texto = "";
  if (cumplioMes && deMas>0){ tipo = "bonus"; titulo = "🏆 ¡BONUS EXTRA!"; texto = `Cumpliste el total de horas de ${nombreMes} y sumaste ${hm(deMas)} h de más. ¡Gracias por la garra!`; }
  else if (cumplioMes){ tipo = "felicito"; titulo = "🎉 ¡Felicitaciones!"; texto = `Cumpliste el total de horas de ${nombreMes}. ¡Excelente trabajo!`; }
  else if (deMas>0){ tipo = "bonus"; titulo = "🏆 ¡Bonus Extra!"; texto = `Este mes llevás ${hm(deMas)} h de más que lo pactado. ¡Gracias por el esfuerzo!`; }
  else if (alDia && alDiaRef>0){ tipo = "felicito"; titulo = "👏 ¡Vas al día con tus horas!"; texto = "Cumpliste todo lo pactado hasta hoy. ¡Seguí así!"; }
  else if (alDiaRef!=null && alDiaRef>(e.total||0)){ tipo = "falta"; titulo = "⏳ Tus horas al día de hoy"; texto = `Te faltan ${hm(alDiaRef-(e.total||0))} h para estar al día con lo pactado.`; }
  box.className = "horas-mes "+tipo; box.textContent = "";
  const kpi = (k,v,cls) => el("div",{class:"hm-k "+(cls||"")}, el("span",{class:"k",text:k}), el("b",{text:v}));
  box.append(...[el("div",{class:"hm-cab"}, el("span",{class:"k",text:`⏱️ Tus horas de ${nombreMes}`}), titulo ? el("b",{class:"hm-titulo",text:titulo}) : null),
    texto ? el("p",{class:"hm-texto",text:texto}) : null,
    el("div",{class:"hm-kpis"}, kpi("Horas totales", hm(total)+" h"), carga!=null ? kpi("Pactado del mes", hm(carga)+" h") : null,
      kpi("Horas de más", deMas>0 ? "+"+hm(deMas)+" h" : "0 h", deMas>0 ? "pos" : "")),
    carga ? el("div",{class:"barra-hoy hm-barra",title:`${Math.round((e.total||0)/carga*100)} % de tu carga del mes`}, el("i",{style:`width:${Math.min(100, Math.round((e.total||0)/carga*100))}%`})) : null,
    extraCasa ? el("p",{class:"hint",text:`Incluye ${hm(extraCasa)} h extra desde casa.`}) : null,
    el("button",{class:"btn sm",type:"button",text:"Ver mis horas totales y horas de más →",onclick:()=>misHoras(body)}),
    el("p",{class:"hint",text:"Es un reconocimiento informativo: no cambia tu liquidación."})].filter(Boolean));
}
/* "Mis horas": solo las propias, por mes, con días, semanas, total, promedio y diferencia con lo esperado (si está cargado). */
async function misHoras(body, mes){
  vigilarF(body);
  mes = mes || hoy().slice(0,7);
  body.textContent=""; body.append(el("div",{class:"card empty"}, el("span",{class:"spin"})," Calculando tus horas…"));
  const fin = (()=>{ const [y,m]=mes.split("-").map(Number); return fechaLocal(new Date(y, m, 0)); })();
  let r; try{ r = await api("resumenHoras", F.token, {desde: mes+"-01", hasta: fin}); }catch(e){ body.textContent=""; toast(msgErr(e)); return jornada(body); }
  body.textContent="";
  const e = r.empleados[0];
  const sel = el("select",{"aria-label":"Mes"}, ...[0,1,2,3].map(i=>{ const d=new Date(); d.setDate(1); d.setMonth(d.getMonth()-i); const k=fechaLocal(d).slice(0,7); return el("option",{value:k,selected:k===mes,text:d.toLocaleDateString("es-AR",{month:"long",year:"numeric"})}); }));
  sel.onchange = ()=>misHoras(body, sel.value);
  body.append(el("div",{class:"card"}, el("div",{class:"row"}, el("h2",{style:"margin:0",text:"⏱️ Mis horas"}), el("span",{class:"spacer"}), sel),
    e ? tablaHorasEmpleado(e, r, false) : el("p",{class:"empty",text:"Sin datos en el período."}),
    el("div",{class:"row"}, el("button",{class:"btn",type:"button",text:"Volver",onclick:()=>jornada(body)}))));
}
/** Bloque de horas de una persona: totales, semanas y detalle por día (lo usan "Mis horas" y la vista de jefes). */
function tablaHorasEmpleado(e, r, jefe, onCorregir){
  const box = el("div",{class:"grid"});
  const kpi = (k,v,cls) => el("div",{class:"hk "+(cls||"")}, el("span",{class:"k",text:k}), el("b",{text:v}));
  const deMas21 = Math.max(0, e.diferencia||0) + (e.totalExtra||0);   // 3.9zz21 · horas de más = por encima de lo pactado + extra desde casa
  box.append(el("div",{class:"hkpis"}, kpi("Total", hm(e.total)+" h"), e.totalExtra ? kpi("🏠 Horas extra", hm(e.totalExtra)+" h", "pos") : null,
    e.totalExtra ? kpi("Total con extra", hm((e.total||0)+e.totalExtra)+" h") : null, kpi("Horas de más", deMas21>0 ? "+"+hm(deMas21)+" h" : "0 h", deMas21>0 ? "pos" : ""), kpi("Días trabajados", String(e.diasTrabajados)), kpi("Promedio diario", e.promedio==null?"–":hm(e.promedio)+" h"),
    e.esperado!=null ? kpi("Esperado", hm(e.esperado)+" h") : null, e.diferencia!=null ? kpi("Diferencia", difTxt(e.diferencia)+" h", e.diferencia<0?"neg":"pos") : null));
  const avisos = [];
  if (e.incompletos) avisos.push(`${e.incompletos} día(s) incompleto(s): no se suman hasta que se corrijan.`);
  if (e.sinFichaje) avisos.push(`${e.sinFichaje} día(s) de apertura sin fichaje (para revisar, no es una conclusión).`);
  if (e.diasPrevios) avisos.push(`${e.diasPrevios} día(s) antes de su primer fichaje${e.primerFichaje?" ("+fmtF(e.primerFichaje)+")":""}: se toman como jornada completa (${hm(e.totalAsumido||0)} h).`);   // 3.9zz26
  if (e.totalIncompleto) avisos.push(`Los días incompletos se toman completos en forma provisoria (${hm(e.totalIncompleto)} h) hasta que se corrijan: nunca se descuentan solos.`);
  if (e.totalFeriado) avisos.push(`${hm(e.totalFeriado)} h trabajadas en feriado: se pagan aparte (doble) y no suman a la diferencia.`);
  if (e.vacaciones && vacOK()) avisos.push(`${e.vacaciones} día(s) de vacaciones y ${e.feriados} feriado(s): no cuentan como ausencia.`);
  else if (e.feriados) avisos.push(`${e.feriados} feriado(s): no cuentan como ausencia.`);
  if (avisos.length) box.append(el("ul",{class:"hint lista-avisos"}, avisos.map(a=>el("li",{text:a}))));
  if (e.contrato) box.append(el("p",{class:"hint",text:`Contratación: ${e.contrato.diasTxt} de ${e.contrato.entrada} a ${e.contrato.salida} (${hm(e.contrato.minDia)} h por día, ${hm(e.contrato.minSemana)} h por semana)${e.cargaMes?` · carga de ${e.cargaMes.mes.split("-").reverse().join("/")}: ${hm(e.cargaMes.minutos)} h en ${e.cargaMes.dias} días (sin feriados${vacOK()?" ni vacaciones":""})`:""}. Lo esperado cuenta solo los días que le tocan. Para sueldos usá la descarga Excel: hoja «Resumen para sueldos» (todo descuento queda a validar).`}));
  else if (e.diferencia!=null) box.append(el("p",{class:"hint",text:`Esperado: ${e.horasEsperadas.horas} h por ${e.horasEsperadas.tipo==="semana"?"semana":"día de apertura"} (sin feriados). La diferencia es informativa: no calcula pagos ni horas extra.`}));
  if (r.redondeo>1) box.append(el("p",{class:"hint",text:`Horas por día redondeadas a ${r.redondeo} minutos.`}));
  if (e.semanas.length){ const tw = el("tbody"); e.semanas.forEach(w=>tw.append(el("tr",{}, el("td",{class:"mono",text:"Semana del "+fmtF(w.semana).slice(0,5)}), el("td",{class:"n",text:hm(w.minutos)}), el("td",{class:"n",text:w.esperado==null?"–":hm(w.esperado)}), el("td",{class:"n",text:w.esperado==null?"–":difTxt(w.minutos-w.esperado)}))));
    box.append(el("div",{class:"tablewrap"}, el("table",{class:"compact"}, el("thead",{},el("tr",{}, el("th",{text:"Semana"}), el("th",{class:"n",text:"Horas"}), el("th",{class:"n",text:"Esperado"}), el("th",{class:"n",text:"Diferencia"}))), tw))); }
  const td = el("tbody");
  e.dias.slice().reverse().forEach(x=>td.append(el("tr",{}, el("td",{class:"mono",text:fmtF(x.fecha).slice(0,5)+" "+x.dia}),
    el("td",{}, el("span",{class:"pill "+(estadoDiaCls[x.estado]||""),text:estadoDiaTxt[x.estado]||x.estado}), x.feriado && x.estado!=="feriado" ? el("span",{class:"pill fer-l",text:"🎉"}) : null, jefe && x.revisar ? el("span",{class:"pill warn",text:"revisar"}) : null, x.manual ? el("span",{class:"pill",text:"manual"}) : null),
    el("td",{class:"mono",text: x.estado==="feriado" ? x.feriado : paresTxt(x.pares)}), el("td",{class:"n",text:x.estado==="previo"&&x.asumido?hm(x.asumido)+" (asumido)":x.minutos==null?(x.minutosParciales&&x.estado==="en_curso"?hm(x.minutosParciales)+"…":"–"):hm(x.minutos)+(x.minutosExtra?" + "+hm(x.minutosExtra)+" extra":"")}),
    jefe ? el("td",{}, x.estado==="incompleto" && onCorregir ? el("button",{class:"btn sm",type:"button",text:"Corregir",onclick:()=>onCorregir(e, x)}) : null) : null)));
  if (!e.dias.length) td.append(el("tr",{},el("td",{colspan:jefe?"5":"4",class:"empty",text:"Sin días en el período."})));
  box.append(el("div",{class:"tablewrap"}, el("table",{class:"compact"}, el("thead",{},el("tr",{}, ...["Día","Estado","Entradas y salidas","Horas"].concat(jefe?[""]:[]).map((x,i)=>el("th",{class:i===3?"n":null,text:x})))), td)));
  return box;
}
/* ===================== Registro de ingresos (vista administrativa) ===================== */
const GEO_TXT = {dentro:"En la sucursal",fuera:"Fuera del radio",precision:"GPS poco preciso",sucursal_incompleta:"Sucursal sin ubicación",sin_permiso:"Sin permiso de ubicación",no_disponible:"Ubicación no disponible",tiempo_agotado:"Ubicación no disponible",no_configurado:"No requerida",sin_referencia:"Registrada (sin referencia)",no_aplica:"No aplica (corrección)"};
const EST_CLS = {valido:"ok",revisar:"warn",corregido:"",anulado:"bad"};
function vFichadas(main){
  const lunes = (()=>{ const d=new Date(); d.setDate(d.getDate()-((d.getDay()+6)%7)); return fechaLocal(d); })();
  const de = el("input",{type:"date",value:lunes}), ha = el("input",{type:"date",value:hoy()});
  const emp = el("select",{}, el("option",{value:"",text:"Todo el personal"})), est = el("select",{}, el("option",{value:"",text:"Todos los estados"}), ...["valido","revisar","corregido","anulado"].map(x=>el("option",{value:x,text:x})));
  const q = el("input",{type:"search",placeholder:"Búsqueda rápida"});
  const suc = el("select",{}, el("option",{value:"",text:"Todas las sucursales"}));   // 3.9zz10
  const body = el("div",{class:"stack"});
  let D = null, abrirFotos = false;
  const cargar = async ()=>{ body.textContent=""; body.append(el("div",{class:"card empty"}, el("span",{class:"spin"})," Cargando…"));
    try{ D = await apiS("listarIngresos", de.value, ha.value); }catch(e){ delete suc.dataset.quiero; abrirFotos = false; body.textContent=""; return body.append(el("div",{class:"card notice bad",text:msgErr(e)})); }
    const nombres = [...new Map(D.lista.map(x=>[x.uid,x.nombre])).entries()].sort((a,b)=>a[1].localeCompare(b[1]));
    const cur = emp.value; emp.textContent=""; emp.append(el("option",{value:"",text:"Todo el personal"}), ...nombres.map(([id,n])=>el("option",{value:id,text:n,selected:id===cur})));
    const sucs = [...new Set(D.lista.map(x=>x.sucursal).filter(Boolean))].sort(), cs = suc.dataset.quiero || suc.value; suc.textContent="";
    suc.append(el("option",{value:"",text:"Todas las sucursales"}), ...sucs.map(n=>el("option",{value:n,text:n,selected:n===cs || (cs==="palermo" && /palermo/i.test(n))}))); delete suc.dataset.quiero;
    pintar(); };
  const pintar = ()=>{ body.textContent=""; if (!D) return;
    const t=q.value.trim().toLowerCase();
    const L = D.lista.filter(x=>(!suc.value||x.sucursal===suc.value)&&(!emp.value||x.uid===emp.value)&&(!est.value||x.estado===est.value)&&(!t||(x.nombre+" "+x.legajo+" "+(x.observacion||"")).toLowerCase().includes(t)));
    // Alertas para revisión (no son conclusiones)
    const al = el("div",{class:"alerts"});
    const pend = D.correcciones.filter(c=>c.estado==="pendiente");
    if (pend.length) al.append(el("div",{class:"notice warn",text:`✋ ${pend.length} solicitud(es) de corrección pendientes de aprobación.`}));
    if (D.pendientes.length) al.append(el("div",{class:"notice",text:`🔎 ${D.pendientes.length} día(s)-persona de apertura sin entrada registrada. Es una alerta para revisar, no una falta.`}));
    if ((D.deVacaciones||[]).length && vacOK()) al.append(el("div",{class:"notice ok",text:`🏖️ ${D.deVacaciones.length} día(s)-persona de vacaciones aprobadas en el período: no cuentan como falta ni como fichada pendiente.`}));
    if (D.sinSalida.length) al.append(el("div",{class:"notice",text:`🔎 ${D.sinSalida.length} jornada(s) con entrada y sin salida.`}));
    const dup = L.filter(x=>x.duplicado).length; if (dup) al.append(el("div",{class:"notice bad",text:`⚠️ ${dup} registro(s) con la secuencia entrada/salida rota (dos entradas seguidas o salida sin entrada): revisar.`}));
    const pb = L.filter(x=>x.precisionBaja && x.estado==="revisar").length; if (pb) al.append(el("div",{class:"notice warn",text:`📡 ${pb} fichaje(s) con precisión baja del GPS, marcados para revisar (la ubicación del celular puede alterarse).`}));
    if (al.children.length) body.append(al);
    // 3.9zz10 · Fotos de las fichadas: galería para revisar quién fichó y cómo
    if (L.length) body.append(galeriaFotos(L, D, abrirFotos)); abrirFotos = false;
    // Jornadas
    const J = D.jornadas.filter(j=>(!suc.value||j.sucursal===suc.value)&&(!emp.value||j.uid===emp.value)&&(!t||(j.nombre+" "+j.legajo).toLowerCase().includes(t)));
    const tj = el("tbody"); J.forEach(j=>tj.append(el("tr",{}, el("td",{class:"mono",text:fmtF(j.fecha)}), el("td",{text:j.nombre}), el("td",{text:j.sucursal||""}), el("td",{class:"mono",text:paresTxt(j.pares)}),
      el("td",{class:"n",text:horas(j.minutos)}), el("td",{}, j.incompleto?el("span",{class:"pill warn",text:j.sinSalida?"Sin salida":"Incompleto"}):j.enCurso?el("span",{class:"pill",text:"En curso"}):null))));
    if (!J.length) tj.append(el("tr",{},el("td",{colspan:"6",class:"empty",text:"Sin jornadas en el período."})));
    body.append(el("div",{class:"card"}, el("h2",{text:"Jornadas"}), el("div",{class:"tablewrap"}, el("table",{}, el("thead",{},el("tr",{}, ...["Fecha","Empleado","Sucursal","Entradas y salidas","Horas","Revisión"].map((x,i)=>el("th",{class:i===4?"n":null,text:x})))), tj))));
    // Detalle de fichadas
    const tb = el("tbody");
    L.forEach(x=>{ const abierto = S.openRow===x.id, tog=()=>{ S.openRow=abierto?null:x.id; pintar(); };
      tb.append(el("tr",{class:"clk"+(abierto?" sel":""),tabindex:"0",onclick:tog,onkeydown:e=>{if(e.key==="Enter")tog();}},
        el("td",{class:"mono",text:fmtF(x.fecha)}), el("td",{text:x.nombre+(x.usuarioInactivo?" (baja)":"")}), el("td",{text:x.sucursal||""}), el("td",{text:(x.tipo==="salida"?"Salida":"Entrada")+(x.modo==="manual"?" (manual)":"")}),
        el("td",{class:"mono",text:x.horaCorregida? x.horaCorregida+" ✎" : (x.hora||"").slice(0,8)}),
        el("td",{},el("span",{class:"pill "+(EST_CLS[x.estado]||""),text:x.estado})), el("td",{text:x.tieneFoto?"📷":x.fotoPurgada?"(vencida)":"—"}),
        el("td",{text:(GEO_TXT[x.geoResultado]||x.geoResultado||"")+(x.distancia!=null?" · "+x.distancia+" m":"")+(x.precisionBaja?" · 📡 baja":"")}), el("td",{text:x.observacion||""})));

    });
    if (!L.length) tb.append(el("tr",{},el("td",{colspan:"9",class:"empty",text:"Sin fichadas con estos filtros."})));
    const selI = L.find(x=>x.id===S.openRow);
    const detI = selI ? el("div",{class:"card detcard"}, el("div",{class:"row"}, el("h3",{style:"margin:0",text:`Detalle · ${selI.nombre} · ${selI.tipo} ${fmtF(selI.fecha)}`}), el("span",{class:"spacer"}), el("button",{class:"btn sm",type:"button",text:"Cerrar detalle",onclick:()=>{S.openRow=null;pintar();}})), detalleIngreso(selI, cargar)) : null;
    body.append(el("div",{class:"card"}, el("h2",{text:"Fichadas"}), el("p",{class:"lead",text:"Tocá una fila para ver la evidencia y revisarla. La hora es la del servidor; las correcciones conservan el registro original."}),
      el("div",{class:"tablewrap"}, el("table",{}, el("thead",{},el("tr",{}, ...["Fecha","Empleado","Sucursal","Tipo","Hora","Estado","Evidencia","Validación","Observaciones"].map(x=>el("th",{text:x})))), tb))));
    if (detI){ body.append(detI); setTimeout(()=>detI.scrollIntoView({behavior:"smooth",block:"start"}),30); }
    // Correcciones
    const tc = el("tbody");
    D.correcciones.slice().sort((a,b)=>(a.estado==="pendiente"?0:1)-(b.estado==="pendiente"?0:1)||b.creado.localeCompare(a.creado)).forEach(c=>{
      const acc = c.estado==="pendiente" ? el("span",{class:"row"},
        el("button",{class:"btn sm",type:"button",text:"✔ Aprobar",onclick:async()=>{ try{ await apiS("resolverCorreccion",c.id,true,""); toast("Corrección aprobada"); cargar(); }catch(e){ toast(msgErr(e)); } }}),
        el("button",{class:"btn sm danger",type:"button",text:"✖ Rechazar",onclick:()=>rechazarSolicitud(c, cargar)}))
        : c.auto && c.estado==="aprobada" ? el("span",{class:"row"}, el("span",{class:"hint",text:"Se ajustó sola · "+(c.comentario||"")}),
            el("button",{class:"btn sm danger",type:"button",text:"Anular",onclick:async()=>{ const mo = prompt(`Anular el olvido de ${c.nombre} (${c.tipo||"entrada"} ${fmtF(c.fecha)} ${c.horaPropuesta}). Motivo (la persona lo ve):`); if (!mo || mo.trim().length<5) return toast("Escribí el motivo (5 letras o más)."); try{ await apiS("anularAutocorreccion", c.id, mo.trim()); toast("Ajuste anulado"); cargar(); }catch(e){ toast(msgErr(e)); } }}))
        : el("span",{text:(c.resueltoPor||"")+(c.comentario?" · "+c.comentario:"")});
      tc.append(el("tr",{}, el("td",{class:"mono",text:fmtF(c.fecha)}), el("td",{text:c.nombre}), el("td",{text:(c.clase==="manual"?"Manual · ":"")+(c.tipo||"entrada")}), el("td",{class:"mono",text: c.clase==="manual" ? (c.horaSolicitada||c.horaPropuesta||"").slice(0,5)+" (hora del pedido)" : (c.horaOriginal||"sin registro").slice(0,5)+" → "+c.horaPropuesta}),
        el("td",{}, c.motivo||"", c.foto ? el("button",{class:"btn sm",type:"button",text:"📷 Foto",style:"margin-left:6px",onclick:async ev=>{ const bt=ev.currentTarget; spinBtn(bt,"…"); try{ const src = await apiS("fotoCorreccion", c.id); if(!okImg(src)) throw 0; verFoto(src, `${c.nombre} · manual ${c.tipo||""} ${fmtF(c.fecha)}`); }catch(e){ toast("No se pudo cargar la foto."); } finally{ unspin(bt); } }}) : null), el("td",{},el("span",{class:"pill "+(c.estado==="aprobada"?"ok":c.estado==="rechazada"?"bad":"warn"),text:c.auto?"ajustada sola (olvido)":c.estado})), el("td",{},acc)));
    });
    if (!D.correcciones.length) tc.append(el("tr",{},el("td",{colspan:"7",class:"empty",text:"Sin solicitudes de corrección."})));
    body.append(el("div",{class:"card"}, el("h2",{text:"Solicitudes (correcciones y fichajes manuales)"}), el("div",{class:"tablewrap"}, el("table",{}, el("thead",{},el("tr",{}, ...["Fecha","Empleado","Tipo","Cambio","Motivo","Estado",""].map(x=>el("th",{text:x})))), tc))));
    if (D.pendientes.length){ const tp=el("tbody"); D.pendientes.forEach(p=>tp.append(el("tr",{}, el("td",{class:"mono"}, fmtF(p.fecha), p.feriado?el("span",{class:"pill",text:"🎉 "+p.feriado}):null), el("td",{text:p.nombre}),
        el("td",{}, el("button",{class:"btn sm",type:"button",text:"Derivar a RR. HH.",onclick:()=>derivar({uid:p.uid,fecha:p.fecha}, p.nombre)})))));
      body.append(el("div",{class:"card"}, el("h2",{text:"Días de apertura sin entrada (para revisar)"}), el("p",{class:"lead",text:"Puede haber motivos válidos (franco, licencia, olvido). Si corresponde, derivalo a RR. HH. Los días cerrados (feriado confirmado o excepción) no aparecen acá."}), el("div",{class:"tablewrap"}, el("table",{class:"compact"}, el("thead",{},el("tr",{}, ...["Fecha","Empleado",""].map(x=>el("th",{text:x})))), tp)))); }
    if ((D.deVacaciones||[]).length && vacOK()){ const tv=el("tbody"); D.deVacaciones.forEach(p=>tv.append(el("tr",{}, el("td",{class:"mono",text:fmtF(p.fecha)}), el("td",{text:p.nombre}), el("td",{},el("span",{class:"pill ok",text:"🏖️ De vacaciones"})))));
      body.append(el("div",{class:"card"}, el("h2",{text:"De vacaciones (aprobadas)"}), el("div",{class:"tablewrap"}, el("table",{class:"compact"}, el("thead",{},el("tr",{}, ...["Fecha","Empleado","Estado"].map(x=>el("th",{text:x})))), tv)))); }
  };
  [emp,est,suc].forEach(x=>x.onchange=pintar); q.oninput=pintar; [de,ha].forEach(x=>x.onchange=cargar);
  const bx = el("button",{class:"btn xl",type:"button",text:"⬇️ Excel"}), bpd = el("button",{class:"btn pdf",type:"button",text:"⬇️ PDF"});
  bx.onclick = async ()=>{ spinBtn(bx,"Preparando…"); try{ const r = await apiS("exportarIngresos", de.value, ha.value); await loadLibs("xlsx"); guardar(`HeyBlackk_Ingresos_${de.value}_a_${ha.value}.xlsx`, new Blob([await xlsxIngresos(r)],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"})); }catch(e){ toast(msgErr(e)); } finally{ unspin(bx); } };
  bpd.onclick = async ()=>{ spinBtn(bpd,"Armando el PDF…"); try{ const r = await apiS("exportarIngresos", de.value, ha.value);
      await exportarPDF37({ titulo:`Ingresos del ${fmtF(de.value)} al ${fmtF(ha.value)}`, archivo:`HeyBlackk_Ingresos_${de.value}_a_${ha.value}`, actualizado:new Date().toISOString(), generado:new Date().toISOString(), por:(S.user&&S.user.nombre)||"", hojas: hojasIngresos(r) }); }
    catch(e){ toast(e && e.message==="load" ? "No se pudo cargar el generador de archivos. Revisá internet y probá de nuevo." : msgErr(e)); } finally{ unspin(bpd); } };
  main.append(el("div",{class:"card filters"}, el("div",{class:"grid2"}, el("label",{class:"f"},"Desde",de), el("label",{class:"f"},"Hasta",ha), el("label",{class:"f"},"Empleado",emp), el("label",{class:"f"},"Estado",est), el("label",{class:"f"},"Sucursal",suc)),
    el("div",{class:"row"}, q, el("button",{class:"btn",type:"button",text:"↻ Actualizar",onclick:cargar}),
      el("button",{class:"btn",type:"button",text:"📷 Fotos de ayer · Palermo",onclick:()=>{ const d=new Date(); d.setDate(d.getDate()-1); de.value=ha.value=fechaLocal(d); suc.dataset.quiero="palermo"; abrirFotos=true; cargar(); }}), bx, bpd)), body);
  cargar();
}
/* 3.9zz10 · Galería de fotos de fichadas del período/sucursal filtrados. Las fotos se cargan recién al abrirla (de a una, como en el detalle). */
function galeriaFotos(L, D, abrir){
  const con = L.filter(x=>x.tieneFoto).length, pc = L.filter(x=>x.equipo==="computadora").length, sin = L.filter(x=>!x.tieneFoto && !x.fotoPurgada).length;
  const det = el("details",{class:"card"}), grid = el("div",{style:"display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px;margin-top:10px"});
  det.append(el("summary",{style:"cursor:pointer;font-weight:700",text:`📷 Fotos de las fichadas · ${con} con foto${sin?` · ⚠️ ${sin} sin foto`:""}${pc?` · 💻 ${pc} desde computadora`:""}`}),
    el("p",{class:"hint",text:`Las fotos se guardan ${D.retencion||90} días y después se borran solas. Desde ahora solo se puede fichar sacándose la foto en el momento con la cámara de la app.`}), grid);
  let hecho = false; const pintarG = ()=>{ if (hecho) return; hecho = true;
    const M = L.slice().sort((a,b)=>(b.fecha+b.hora).localeCompare(a.fecha+a.hora)).slice(0,60);
    M.forEach(x=>{ const tit = `${x.nombre} · ${x.tipo==="salida"?"Salida":"Entrada"} ${fmtF(x.fecha)} ${(x.horaCorregida||x.hora||"").slice(0,5)}`;
      grid.append(el("div",{style:"display:grid;gap:4px;justify-items:center;text-align:center"},
        x.tieneFoto ? miniFoto("fotoIngreso", x.id, tit) : el("div",{class:"foto",style:"display:grid;place-items:center;font-size:12px",text:x.fotoPurgada?"(vencida)":"Sin foto"}),
        el("b",{style:"font-size:13px",text:x.nombre}), el("span",{class:"hint",text:`${x.tipo==="salida"?"Salida":"Entrada"} ${fmtF(x.fecha)} ${(x.horaCorregida||x.hora||"").slice(0,5)}${x.modo==="manual"?" · manual":""}`}),
        x.equipo==="computadora" ? el("span",{class:"pill warn",text:"💻 computadora"}) : x.equipo==="celular" ? el("span",{class:"hint",text:"📱 celular"}) : null,
        x.sucursal ? el("span",{class:"hint",text:x.sucursal}) : null)); });
    if (L.length > 60) grid.append(el("p",{class:"hint",text:`Se muestran las 60 más recientes de ${L.length}. Acotá las fechas o la sucursal para ver el resto.`})); };
  det.addEventListener("toggle", ()=>{ if (det.open) pintarG(); });
  if (abrir){ det.open = true; pintarG(); setTimeout(()=>det.scrollIntoView({behavior:"smooth",block:"start"}),50); }
  return det;
}
function detalleIngreso(x, recargar){
  const obs = el("input",{type:"text",maxlength:"300",value:x.observacion||"",placeholder:"Observación"});
  const est = el("select",{}, ...["valido","revisar","anulado"].map(v=>el("option",{value:v,text:v,selected:x.estado===v})));
  const box = el("div",{class:"dl"});
  box.append(el("div",{class:"row"}, x.tieneFoto ? miniFoto("fotoIngreso", x.id, `${x.nombre} · ${x.tipo} ${fmtF(x.fecha)} ${x.hora}`) : el("span",{class:"lead",text: x.fotoPurgada?"La foto se eliminó por la política de retención.":"Sin foto."}),
    el("div",{class:"grid",style:"flex:1;min-width:220px"},
      el("span",{text:`Ubicación: ${GEO_TXT[x.geoResultado]||x.geoResultado}${x.distancia!=null?" · a "+x.distancia+" m de "+(x.sucursal||"la sucursal"):""}${x.precision!=null?" · precisión ±"+x.precision+" m":""}`}),
      x.latitud!=null ? el("span",{class:"mono hint",text:`Lat ${x.latitud} · Long ${x.longitud} (solo jefes)`}) : null,
      el("span",{text:"Modo: "+(x.modo==="manual"?"manual":x.modo==="correccion"?"por corrección":"automático")}),
      x.horaCorregida ? el("span",{text:`Hora original: ${x.hora||"sin registro"} · vigente: ${x.horaCorregida}`}) : null,
      (x.correcciones||[]).length ? el("ul",{class:"hint lista-avisos"}, x.correcciones.map(c=>el("li",{text:`${fechaHora(c.ts)} · ${c.por}: ${c.de||"(sin registro)"} → ${c.a} · ${c.motivo}`}))) : null,
      x.revisadoPor ? el("span",{class:"hint",text:"Revisado por "+x.revisadoPor}) : null,
      el("p",{class:"hint",text:"La foto, la hora y la ubicación son datos de apoyo: por sí solos no prueban identidad ni presencia."}))));
  box.append(el("div",{class:"grid2"}, el("label",{class:"f"},"Observación",obs), el("label",{class:"f"},"Estado",est)),
    el("div",{class:"row"}, el("button",{class:"btn sm primary",type:"button",text:"Guardar revisión",onclick:async e=>{ e.stopPropagation(); try{ await apiS("observarIngreso", x.id, obs.value, est.value); toast("Revisión guardada"); recargar(); }catch(err){ toast(msgErr(err)); } }}),
      x.estado!=="anulado" ? el("button",{class:"btn sm",type:"button",text:"✎ Corregir hora",onclick:e=>{ e.stopPropagation(); corregirHora(x, recargar); }}) : null,
      el("button",{class:"btn sm",type:"button",text:"Derivar a RR. HH.",onclick:e=>{ e.stopPropagation(); derivar({ingresoId:x.id}, x.nombre); }}),
      botonBorrarRegistro(x, recargar)));
  box.append(el("p",{class:"hint",text:"Para anular, elegí «anulado» y escribí el motivo en la observación (es obligatorio). Nada se borra: queda el registro original y quién lo cambió."}));
  return box;
}
function derivar(ref, nombre){
  const tipo = el("select",{}, ...[["llegada_tarde","Llegada tarde"],["inasistencia","Inasistencia"],["salida_anticipada","Salida anticipada"],["otra","Otra"]].map(([v,t])=>el("option",{value:v,text:t})));
  const det = el("textarea",{maxlength:"400",placeholder:"Detalle para RR. HH."}), ok = el("button",{class:"btn primary",type:"button",text:"Derivar"});
  const m = modal(el("div",{class:"grid"}, el("h2",{text:"Derivar a RR. HH. · "+nombre}), el("p",{class:"lead",text:"La novedad la gestiona RR. HH. por su circuito. No se genera ninguna falta automática."}), el("label",{class:"f"},"Tipo",tipo), el("label",{class:"f"},"Detalle",det),
    el("div",{class:"row"}, ok, el("button",{class:"btn",type:"button",text:"Cancelar",onclick:()=>m.cerrar()}))));
  ok.onclick = async ()=>{ spinBtn(ok); try{ await apiS("derivarRRHH", ref, tipo.value, det.value); m.cerrar(); toast("✅ Derivado a RR. HH."); }catch(e){ unspin(ok); toast(msgErr(e)); } };
}
/* Mismo contenido que el Excel, como hojas para el PDF (exportarPDF37). */
function hojasIngresos(r){
  const H = (nombre, columnas, filas) => ({ nombre, columnas, filas });
  return [
    H("Jornadas", ["Fecha","Empleado","Usuario","Sucursal","Entradas y salidas","Horas","Revisión"], r.jornadas.map(j=>[fmtF(j.fecha),j.nombre,j.legajo,j.sucursal||"",paresTxt(j.pares),j.minutos==null?"":horas(j.minutos),j.incompleto?"Incompleto":""])),
    H("Fichadas", ["Fecha","Empleado","Usuario","Sucursal","Tipo","Modo","Hora","Hora corregida","Estado","Ubicación","Distancia (m)","Precisión (m)","Latitud","Longitud","Foto","Observación","Revisado por"], r.lista.map(x=>[fmtF(x.fecha),x.nombre,x.legajo,x.sucursal||"",x.tipo,x.modo||"",x.hora,x.horaCorregida,x.estado,GEO_TXT[x.geoResultado]||x.geoResultado,x.distancia??"",x.precision??"",x.latitud??"",x.longitud??"",x.tieneFoto?"Sí":"No",x.observacion,x.revisadoPor])),
    H("Correcciones", ["Fecha","Empleado","Tipo","Hora original","Hora propuesta","Motivo","Estado","Resuelto por"], r.correcciones.map(c=>[fmtF(c.fecha),c.nombre,c.tipo||"entrada",c.horaOriginal,c.horaPropuesta,c.motivo,c.auto?"ajustada sola (olvido)":c.estado,c.resueltoPor||""])),
    H("Sin entrada (revisar)", ["Fecha","Empleado","Usuario"], r.pendientes.map(p=>[fmtF(p.fecha),p.nombre,p.legajo]))
  ];
}
async function xlsxIngresos(r){
  const wb = new ExcelJS.Workbook(); wb.creator="Hey Blackk";
  const hoja = (nombre, cab, filas) => { const ws = wb.addWorksheet(nombre, {views:[{state:"frozen",ySplit:1}]}); ws.addRow(cab); ws.getRow(1).font={bold:true,color:{argb:"FFFFFFFF"}}; ws.getRow(1).fill={type:"pattern",pattern:"solid",fgColor:{argb:"FF111113"}};
    filas.forEach(f=>ws.addRow(f.map(v=>typeof v==="string" && /^[=+\-@]/.test(v) ? "'"+v : v))); ws.columns.forEach(c=>c.width=18); };
  hoja("Jornadas", ["Fecha","Empleado","Usuario","Sucursal","Entradas y salidas","Horas","Revisión"], r.jornadas.map(j=>[fmtF(j.fecha),j.nombre,j.legajo,j.sucursal||"",paresTxt(j.pares),j.minutos==null?"":horas(j.minutos),j.incompleto?"Incompleto":""]));
  hoja("Fichadas", ["Fecha","Empleado","Usuario","Sucursal","Tipo","Modo","Hora","Hora corregida","Estado","Ubicación","Distancia (m)","Precisión (m)","Latitud","Longitud","Foto","Observación","Revisado por"], r.lista.map(x=>[fmtF(x.fecha),x.nombre,x.legajo,x.sucursal||"",x.tipo,x.modo||"",x.hora,x.horaCorregida,x.estado,GEO_TXT[x.geoResultado]||x.geoResultado,x.distancia??"",x.precision??"",x.latitud??"",x.longitud??"",x.tieneFoto?"Sí":"No",x.observacion,x.revisadoPor]));
  hoja("Correcciones", ["Fecha","Empleado","Tipo","Hora original","Hora propuesta","Motivo","Estado","Resuelto por"], r.correcciones.map(c=>[fmtF(c.fecha),c.nombre,c.tipo||"entrada",c.horaOriginal,c.horaPropuesta,c.motivo,c.auto?"ajustada sola (olvido)":c.estado,c.resueltoPor||""]));
  hoja("Sin entrada (revisar)", ["Fecha","Empleado","Usuario"], r.pendientes.map(p=>[fmtF(p.fecha),p.nombre,p.legajo]));
  return wb.xlsx.writeBuffer();
}
/* ===================== 3.4 · Fichaje y horas (sección de jefes) =====================
   Hoy por sucursal · Pendientes (fichajes manuales y correcciones) · Horas (filtros y exportación a la planilla) · Fichadas · Sucursales.
   Todo se valida en el servidor; acá solo se muestra. La ubicación (lat/long) llega solo a esta sección. */
function vIngresos(main){
  const T = [["hoy","📍 Hoy"],["pendientes","✋ Pendientes"],["horas","⏱️ Horas"],["rrhh","👥 Panorama RRHH"],["fichadas","🧾 Fichadas"],["sucursales","🏬 Sucursales"]];
  if (S.user && S.user.rol==="admin") T.push(["borrar","🗑️ Borrar registros"]);   // 3.5: solo administración (el servidor también lo exige)
  tabs(main, T, "hoy", (id, body)=>
    ({hoy:vHoyFich, pendientes:vPendientesFich, horas:vHorasJefes, rrhh:vPanoramaRRHH, fichadas:vFichadas, sucursales:vSucursales, borrar:vBorradoFich})[id](body));
}
const EST_HOY = {adentro:["Adentro","ok"], salio:["Salió",""], falta:["Sin fichaje","bad"], vacaciones:VAC_ON?["De vacaciones","ok"]:["Hoy no le toca",""], feriado:["Feriado","fer-l"], no_abre:["No abre hoy",""], no_le_toca:["Hoy no le toca",""], manual_pendiente:["Manual pendiente","warn"], revisar:["Revisar secuencia","warn"]};
async function vHoyFich(body){
  body.append(el("div",{class:"card empty"}, el("span",{class:"spin"})," Cargando el día…"));
  let P; try{ P = await apiS("panelFichajesHoy"); }catch(e){ body.textContent=""; return body.append(el("div",{class:"card notice bad",text:msgErr(e)})); }
  body.textContent="";
  const pend = P.manualesPendientes + P.correccionesPendientes;
  body.append(el("div",{class:"row"}, el("span",{class:"lead",style:"margin:0",text:"Hoy, "+fmtF(P.fecha)}), el("span",{class:"spacer"}),
    pend ? el("button",{class:"btn sm danger",type:"button",text:`✋ ${pend} pendiente${pend>1?"s":""}`,onclick:()=>{ location.hash="#/ingresos/pendientes"; }}) : null,
    el("button",{class:"btn sm",type:"button",text:"↻ Actualizar",onclick:()=>{ body.textContent=""; vHoyFich(body); }})));
  P.sucursales.forEach(s=>{
    const card = el("div",{class:"card suc-hoy"});
    card.append(el("div",{class:"row"}, el("h2",{style:"margin:0",text:"🏬 "+s.nombre}), el("span",{class:"pill "+(s.feriado?"fer-l":s.abre?"ok":""),text:s.feriado?"Feriado: "+s.feriado:s.abre?"Abre hoy":"No abre hoy"}), el("span",{class:"spacer"}),
      el("span",{class:"hint",text:s.direccion||""})));
    if (s.incompleta.length) card.append(el("div",{class:"notice bad"}, `⚠️ Faltan datos de la sucursal (${s.incompleta.join(", ")}): nadie de ${s.nombre} puede fichar con ubicación hasta completarlos. `,
      el("button",{class:"btn sm",type:"button",text:"Completar",onclick:()=>{ location.hash="#/ingresos/sucursales"; }})));
    s.avisos.forEach(a=>card.append(el("p",{class:"hint",text:"ℹ️ "+a})));
    card.append(el("div",{class:"hkpis"}, ...[["Adentro",s.adentro],["Salieron",s.salieron],["Sin fichaje",s.faltan]].concat(vacOK() ? [["De vacaciones",s.deVacaciones]] : []).map(([k,v])=>el("div",{class:"hk"+(k==="Sin fichaje"&&v?" neg":"")}, el("span",{class:"k",text:k}), el("b",{text:String(v)})))));
    const tb = el("tbody");
    s.personas.forEach(p=>{ const [txt,cls] = EST_HOY[p.estado]||[p.estado,""];
      tb.append(el("tr",{}, el("td",{text:p.nombre}), el("td",{}, el("span",{class:"pill "+cls,text: p.estado==="adentro" ? `Adentro desde ${p.pares.length?p.pares[p.pares.length-1].entrada:"?"}` : p.estado==="salio" ? `Salió ${p.ultima}` : txt}),
          p.revisar ? el("span",{class:"pill warn",text:"📡 revisar"}) : null, p.manualesPendientes ? el("span",{class:"pill warn",text:"✋ manual"}) : null),
        el("td",{class:"mono",text:paresTxt(p.pares)||"—"}), el("td",{class:"n",text:p.minutos?hm(p.minutos):"–"}),
        el("td",{}, p.abiertaAnterior ? el("span",{class:"pill warn",text:`Entrada abierta del ${fmtF(p.abiertaAnterior.fecha).slice(0,5)}`}) : null))); });
    if (!s.personas.length) tb.append(el("tr",{},el("td",{colspan:"5",class:"empty",text:"Sin personal que fiche en esta sucursal."})));
    card.append(el("div",{class:"tablewrap"}, el("table",{class:"compact"}, el("thead",{},el("tr",{}, ...["Persona","Estado","Entradas y salidas","Horas hoy",""].map((x,i)=>el("th",{class:i===3?"n":null,text:x})))), tb)));
    body.append(card);
  });
  body.append(el("p",{class:"hint",text:"«Sin fichaje» es una alerta para revisar, no una conclusión sobre la persona. "+(vacOK()?"Vacaciones aprobadas y feriados":"Los feriados")+" no cuentan como ausencia."}));
}
/* Rechazo con motivo obligatorio (la persona lo ve). Sirve para fichajes manuales y correcciones. */
function rechazarSolicitud(c, recargar){
  const mo = el("textarea",{maxlength:"300",placeholder:"Motivo del rechazo (lo va a ver la persona)","aria-label":"Motivo del rechazo"}), ok = el("button",{class:"btn danger",type:"button",text:"Rechazar"});
  const m = modal(el("div",{class:"grid"}, el("h2",{text:`Rechazar · ${c.nombre}`}), el("p",{class:"lead",text:`${c.clase==="manual"?"Fichaje manual":"Corrección"} de ${c.tipo||"entrada"} del ${fmtF(c.fecha)}.`}), mo,
    el("div",{class:"row"}, ok, el("button",{class:"btn",type:"button",text:"Cancelar",onclick:()=>m.cerrar()}))));
  ok.onclick = async ()=>{ if (mo.value.trim().length<3) return toast("Escribí el motivo del rechazo."); spinBtn(ok,"Guardando…");
    try{ await apiS("resolverCorreccion", c.id, false, mo.value); m.cerrar(); toast("Solicitud rechazada"); recargar(); }catch(e){ unspin(ok); toast(msgErr(e)); } };
  setTimeout(()=>mo.focus(),60);
}
/* Corrección de un jefe sobre un fichaje existente: hora + motivo obligatorio. Se conserva el original. */
function corregirHora(x, recargar){
  const h = el("input",{type:"time",value:(x.horaCorregida||x.hora||"09:00").slice(0,5),"aria-label":"Hora correcta"}), mo = el("input",{type:"text",maxlength:"300",placeholder:"Motivo (obligatorio)","aria-label":"Motivo"});
  const ok = el("button",{class:"btn primary",type:"button",text:"Guardar corrección"});
  const m = modal(el("div",{class:"grid"}, el("h2",{text:`Corregir ${x.tipo} · ${x.nombre}`}), el("p",{class:"lead",text:`${fmtF(x.fecha)} · registrada ${x.hora||"sin hora"}${x.horaCorregida?" · vigente "+x.horaCorregida:""}. Se conserva la hora original y queda quién y cuándo la corrigió.`}),
    el("div",{class:"grid2"}, el("label",{class:"f"},"Hora correcta",h), el("label",{class:"f"},"Motivo",mo)), el("div",{class:"row"}, ok, el("button",{class:"btn",type:"button",text:"Cancelar",onclick:()=>m.cerrar()}))));
  ok.onclick = async ()=>{ if (mo.value.trim().length<5) return toast("Escribí el motivo de la corrección."); spinBtn(ok,"Guardando…");
    try{ await apiS("corregirFichaje", x.id, h.value, mo.value); m.cerrar(); toast("✅ Corrección guardada"); recargar(); }catch(e){ unspin(ok); toast(msgErr(e)); } };
}
/* Carga de un fichaje faltante (p. ej. la salida de un día incompleto). */
function cargarFaltante(e, d, recargar){
  const ultima = (d.pares||[]).slice(-1)[0]||{}, tipo = el("select",{"aria-label":"Tipo"}, el("option",{value:"salida",text:"Salida",selected:!!ultima.entrada&&!ultima.salida}), el("option",{value:"entrada",text:"Entrada",selected:!ultima.entrada}));
  const h = el("input",{type:"time",value:"18:00","aria-label":"Hora"}), mo = el("input",{type:"text",maxlength:"300",placeholder:"Motivo (obligatorio)","aria-label":"Motivo"});
  const ok = el("button",{class:"btn primary",type:"button",text:"Cargar fichaje"});
  const m = modal(el("div",{class:"grid"}, el("h2",{text:`Completar el ${fmtF(d.fecha)} · ${e.nombre}`}), el("p",{class:"lead",text:`Registrado: ${paresTxt(d.pares)}. Cargá lo que falta; queda como fichaje manual hecho por vos, con el motivo.`}),
    el("div",{class:"grid2"}, el("label",{class:"f"},"Tipo",tipo), el("label",{class:"f"},"Hora",h)), el("label",{class:"f"},"Motivo",mo), el("div",{class:"row"}, ok, el("button",{class:"btn",type:"button",text:"Cancelar",onclick:()=>m.cerrar()}))));
  ok.onclick = async ()=>{ if (mo.value.trim().length<5) return toast("Escribí el motivo."); spinBtn(ok,"Guardando…");
    try{ await apiS("cargarFichajeJefe", e.uid, d.fecha, tipo.value, h.value, mo.value); m.cerrar(); toast("✅ Fichaje cargado"); recargar(); }catch(x){ unspin(ok); toast(msgErr(x)); } };
}
async function vPendientesFich(body){
  body.append(el("div",{class:"card empty"}, el("span",{class:"spin"})," Cargando pendientes…"));
  let D; try{ D = await apiS("listarIngresos", diasAtras(60), hoy()); }catch(e){ body.textContent=""; return body.append(el("div",{class:"card notice bad",text:msgErr(e)})); }
  body.textContent="";
  const recargar = ()=>{ body.textContent=""; vPendientesFich(body); };
  const pend = D.correcciones.filter(c=>c.estado==="pendiente").sort((a,b)=>a.creado.localeCompare(b.creado));
  const man = pend.filter(c=>c.clase==="manual"), cor = pend.filter(c=>c.clase!=="manual");
  const GEOM = {fuera:"fuera del radio", precision:"GPS poco preciso", sin_permiso:"sin permiso de ubicación", no_disponible:"sin ubicación", tiempo_agotado:"sin ubicación", sucursal_incompleta:"sucursal sin ubicación cargada", dentro:"dentro del radio"};
  const tarjeta = c => el("div",{class:"persona"},
    el("div",{class:"pinfo"}, el("b",{text:`${c.nombre} · ${c.clase==="manual"?"fichaje manual":"corrección"} de ${c.tipo||"entrada"}`}),
      el("span",{class:"mono",text: c.clase==="manual" ? `${fmtF(c.fecha)} ${String(c.horaSolicitada||c.horaPropuesta).slice(0,5)} (hora del servidor al pedirlo) · ${c.sucursal||""}` : `${fmtF(c.fecha)} · ${(c.horaOriginal||"sin registro").slice(0,5)} → ${c.horaPropuesta}`}),
      el("span",{text:"Motivo: "+c.motivo}),
      c.clase==="manual" ? el("span",{class:"hint",text:`Ubicación del intento: ${GEOM[c.geoMotivo]||c.geoMotivo||"—"}${c.distancia!=null?" · a "+c.distancia+" m":""}${c.precision!=null?" · ±"+c.precision+" m":""}${c.geo?" · lat "+c.geo.lat+", long "+c.geo.lng:""}`}) : null,
      el("span",{class:"hint",text:"Pedido el "+fechaHora(c.creado)})),
    el("div",{class:"row"}, el("button",{class:"btn sm primary",type:"button",text:"✔ Aprobar",onclick:async e=>{ const b=e.currentTarget; spinBtn(b); try{ await apiS("resolverCorreccion", c.id, true, ""); toast("✅ Aprobado"); recargar(); }catch(x){ unspin(b); toast(msgErr(x)); } }}),
      el("button",{class:"btn sm danger",type:"button",text:"✖ Rechazar",onclick:()=>rechazarSolicitud(c, recargar)})));
  body.append(el("div",{class:"card"}, el("h2",{text:`✋ Fichajes manuales pendientes (${man.length})`}),
    el("p",{class:"lead",text:"Se piden cuando la ubicación no valida. Al aprobar, queda registrado con la hora del servidor del momento del pedido."}),
    man.length ? el("div",{class:"plist"}, man.map(tarjeta)) : el("div",{class:"empty",text:"Sin fichajes manuales pendientes."})));
  body.append(el("div",{class:"card"}, el("h2",{text:`✎ Correcciones pendientes (${cor.length})`}),
    cor.length ? el("div",{class:"plist"}, cor.map(tarjeta)) : el("div",{class:"empty",text:"Sin correcciones pendientes."})));
  if (D.incompletos && D.incompletos.length) body.append(el("div",{class:"card"}, el("h2",{text:`Días incompletos (últimos 60 días): ${D.incompletos.length}`}),
    el("p",{class:"lead",text:"Entrada sin salida u orden roto: no se suman a las horas hasta corregirlos. Se completan desde la pestaña Horas."}),
    el("ul",{class:"lista-avisos"}, D.incompletos.slice(0,30).map(j=>el("li",{text:`${fmtF(j.fecha)} · ${j.nombre} · ${paresTxt(j.pares)}`})))));
}
async function vHorasJefes(body){
  const de = el("input",{type:"date",value:hoy().slice(0,8)+"01"}), ha = el("input",{type:"date",value:hoy(),max:hoy()});
  const su = el("select",{}, el("option",{value:"",text:"Todas las sucursales"})), em = el("select",{}, el("option",{value:"",text:"Todo el personal"}));
  const res = el("div",{class:"stack"});
  let R = null, cargados = false;
  const cargar = async ()=>{ res.textContent=""; res.append(el("div",{class:"card empty"}, el("span",{class:"spin"})," Calculando horas…"));
    try{ R = await apiS("resumenHoras", {desde:de.value, hasta:ha.value, sucursal:su.value||null, uid:em.value||null}); }catch(e){ res.textContent=""; return res.append(el("div",{class:"card notice bad",text:msgErr(e)})); }
    if (!cargados){ cargados=true; R.sucursales.forEach(n=>su.append(el("option",{value:n,text:n}))); R.empleados.forEach(x=>em.append(el("option",{value:x.uid,text:x.nombre+" · "+x.sucursal}))); }
    pintar(); };
  const pintar = ()=>{ res.textContent="";
    if (!R.empleados.length) return res.append(el("div",{class:"card empty",text:"Sin personal que fiche con estos filtros."}));
    // Resumen general
    const tb = el("tbody");
    R.empleados.forEach(x=>tb.append(el("tr",{}, el("td",{text:x.nombre}), el("td",{text:x.sucursal}), el("td",{class:"n",text:String(x.diasTrabajados)}), el("td",{class:"n",text:hm(x.total)}), el("td",{class:"n",text:x.totalExtra?hm(x.totalExtra):"–"}),
      el("td",{class:"n",text:x.promedio==null?"–":hm(x.promedio)}), el("td",{class:"n",text:x.esperado==null?"–":hm(x.esperado)}), el("td",{class:"n "+(x.diferencia<0?"neg":""),text:difTxt(x.diferencia)}),
      el("td",{}, x.incompletos?el("span",{class:"pill warn",text:x.incompletos+" incompl."}):null, x.sinFichaje?el("span",{class:"pill bad",text:x.sinFichaje+" sin fichaje"}):null, x.revisar?el("span",{class:"pill warn",text:x.revisar+" revisar"}):null))));
    res.append(el("div",{class:"card"}, el("h2",{text:`Resumen del ${fmtF(R.desde)} al ${fmtF(R.hasta)}`}),
      el("div",{class:"tablewrap"}, el("table",{}, el("thead",{},el("tr",{}, ...["Persona","Sucursal","Días","Total","Extra 🏠","Promedio","Esperado","Diferencia","Revisar"].map((x,i)=>el("th",{class:i>=2&&i<=7?"n":null,text:x})))), tb)),
      el("p",{class:"hint",text:(vacOK()?"Vacaciones aprobadas y feriados":"Los feriados")+" no cuentan como ausencia. La diferencia con lo esperado es informativa: no calcula pagos ni horas extra legales."+(R.redondeo>1?` Redondeo: ${R.redondeo} min por día.`:"")})));
    R.empleados.forEach(x=>res.append(el("details",{class:"card"}, el("summary",{}, el("b",{text:x.nombre}), ` · ${x.sucursal} · ${hm(x.total)} h${x.totalExtra?` + ${hm(x.totalExtra)} h extra`:""}`), tablaHorasEmpleado(x, R, true, (e,d)=>cargarFaltante(e, d, cargar)))));
  };
  const bx = el("button",{class:"btn primary",type:"button",text:"⬆️ Exportar a la planilla (hoja «Horas»)"});
  bx.onclick = async ()=>{ spinBtn(bx,"Exportando…"); try{ const r = await apiS("exportarHoras", {desde:de.value, hasta:ha.value, sucursal:su.value||null, uid:em.value||null});
      modal(el("div",{class:"grid"}, el("h2",{text:"✅ Exportado a la hoja «Horas»"}), el("p",{class:"lead",text:`${r.empleados} persona(s) · ${r.filas} filas. La hoja se reemplaza en cada exportación (queda registrado en el historial). Para tener el archivo en tu computadora, descargalo acá:`}),
        el("div",{class:"row"}, botonHoras39(R,"xlsx"), botonHoras39(R,"pdf"))));
    }catch(e){ toast(msgErr(e)); } finally{ unspin(bx); } };
  [de,ha,su,em].forEach(x=>x.onchange=cargar);
  body.append(el("div",{class:"card filters"}, el("div",{class:"grid2"}, el("label",{class:"f"},"Desde",de), el("label",{class:"f"},"Hasta",ha), el("label",{class:"f"},"Sucursal",su), el("label",{class:"f"},"Empleado",em)),
    el("div",{class:"row"}, el("button",{class:"btn",type:"button",text:"↻ Actualizar",onclick:cargar}), botonHoras39(()=>R,"xlsx"), botonHoras39(()=>R,"pdf"), bx)), res);
  cargar();
}
async function vSucursales(body){
  body.append(el("div",{class:"card empty"}, el("span",{class:"spin"})," Cargando sucursales…"));
  let L; try{ L = await apiS("listarSucursales"); }catch(e){ body.textContent=""; return body.append(el("div",{class:"card notice bad",text:msgErr(e)})); }
  body.textContent="";
  body.append(el("div",{class:"card notice",text:"📄 Estos datos están en la hoja «Sucursales» de la planilla: podés editarlos acá o directamente en la hoja (latitud, longitud, radio en metros, días de apertura como «mié, jue, vie, sáb» o «lun a sáb», y Activa Sí/No). Si falta un dato, nadie de esa sucursal puede fichar con ubicación y la app lo avisa."}));
  const form = (s) => {
    const n = el("input",{type:"text",maxlength:"40",value:s?s.nombre:"",placeholder:"Nombre (ej.: Lima)","aria-label":"Nombre"}), di = el("input",{type:"text",maxlength:"120",value:s?s.direccion:"",placeholder:"Dirección","aria-label":"Dirección"});
    const la = el("input",{type:"text",inputmode:"decimal",value:s&&s.lat!=null?String(s.lat):"",placeholder:"-34.6210674","aria-label":"Latitud"}), lo = el("input",{type:"text",inputmode:"decimal",value:s&&s.lng!=null?String(s.lng):"",placeholder:"-58.3817634","aria-label":"Longitud"});
    const ra = el("input",{type:"number",min:"10",max:"2000",value:s&&s.radio!=null?s.radio:100,"aria-label":"Radio en metros"}), dd = el("input",{type:"text",maxlength:"60",value:s&&s.diasPropios?s.diasTxt:"",placeholder:"mié, jue, vie, sáb (vacío = los generales)","aria-label":"Días de apertura"});
    const ac = el("input",{type:"checkbox",checked:!s||s.activa});
    const b = el("button",{class:"btn primary",type:"button",text:s?"Guardar cambios":"➕ Agregar sucursal"});
    b.onclick = async ()=>{ spinBtn(b,"Guardando…"); try{ await apiS("guardarSucursal", {fila:s?s.fila:null, nombre:n.value, direccion:di.value, lat:la.value, lng:lo.value, radio:ra.value, dias:dd.value, activa:ac.checked}); toast("✅ Sucursal guardada"); body.textContent=""; vSucursales(body); }catch(e){ unspin(b); toast(msgErr(e)); } };
    const aqui = el("button",{class:"btn",type:"button",text:"📡 Usar mi ubicación actual",onclick:async e=>{ const bt=e.currentTarget; spinBtn(bt,"Ubicando…"); const g = await ubicacion(); unspin(bt);
      if (g.error) return toast("No se pudo obtener la ubicación ("+g.error.replace("_"," ")+")."); la.value=g.lat.toFixed(7); lo.value=g.lng.toFixed(7); toast(`Ubicación tomada (precisión ±${Math.round(g.acc)} m). Revisá y tocá Guardar.`); }});
    return el("div",{class:"grid"}, el("div",{class:"grid2"}, el("label",{class:"f"},"Nombre",n), el("label",{class:"f"},"Dirección",di), el("label",{class:"f"},"Latitud",la), el("label",{class:"f"},"Longitud",lo),
        el("label",{class:"f"},"Radio (metros)",ra), el("label",{class:"f"},"Días de apertura",dd)), el("label",{class:"chk"},ac," Activa"),
      el("div",{class:"row"}, aqui, b), el("p",{class:"hint",text:"Para tomar la ubicación con el teléfono, parate adentro del local. Editar sucursales pide tu PIN y queda en el historial."}));
  };
  L.forEach(s=>body.append(el("details",{class:"card",open:s.incompleta.length>0},
    el("summary",{}, el("b",{text:"🏬 "+s.nombre}), " ", s.incompleta.length ? el("span",{class:"pill bad",text:"Incompleta"}) : el("span",{class:"pill ok",text:"Completa"}), !s.activa ? el("span",{class:"pill",text:"Inactiva"}) : null,
      el("span",{class:"hint",text:` · radio ${s.radio??"?"} m · ${s.diasTxt} · ${s.personas} persona(s)`})),
    s.incompleta.length ? el("div",{class:"notice bad",text:"Falta: "+s.incompleta.join(", ")+". Hasta completarlo, nadie de esta sucursal puede fichar con ubicación."}) : null,
    ...s.avisos.map(a=>el("p",{class:"hint",text:"ℹ️ "+a})), form(s))));
  body.append(el("details",{class:"card"}, el("summary",{}, el("b",{text:"➕ Agregar una sucursal"})), form(null)));
}

/* 3.9w · Horas: Excel y PDF directos (resumen, detalle por día y por semana), armados con lo que se ve en pantalla. Sin Drive ni permisos. */
const h2d39 = m => m==null ? null : Math.round(m/60*100)/100;
function hojasHoras39(R){
  const E = R.empleados || [];
  // 3.9zz26 · Resumen para sueldos (criterio RR. HH.): lo trabajado vs lo que debió trabajar. Lo previo al primer fichaje y los incompletos se toman completos; las horas en feriado van aparte (pago doble). Todo descuento queda «a validar».
  const sue = E.map(x=>{ const deb = x.esperado, trab = (x.total||0)+(x.totalAsumido||0)+(x.totalIncompleto||0)-(x.totalFeriado||0), dif = deb==null?null:trab-deb;
    const av = [x.primerFichaje?null:"Sin fichajes en el período: se tomó completo", x.sinFichaje?`${x.sinFichaje} día(s) sin fichaje: validar si fue falta, licencia o franco`:null, x.incompletos?`${x.incompletos} día(s) incompletos: corregir el fichaje`:null, x.totalFeriado?"Trabajó en feriado: pagar doble":null, deb==null?"Sin horario pactado cargado":null].filter(Boolean);
    return [x.nombre, x.sucursal, x.primerFichaje?fmtF(x.primerFichaje):"—", h2d39(deb), h2d39(x.total||0), h2d39(x.totalAsumido||0), h2d39(x.totalIncompleto||0), h2d39(trab), h2d39(dif), dif>0?h2d39(dif):0, dif<0?h2d39(-dif):0, h2d39(x.totalFeriado||0), h2d39(x.totalExtra||0), av.length?"REVISAR":"OK", av.join(" · ")]; });
  return [
    { nombre:"Resumen para sueldos", columnas:["Persona","Sucursal","Primer fichaje","Debió trabajar (h)","Trabajó fichado (h)","Asumido antes del 1.er fichaje (h)","Incompletos tomados completos (h)","Trabajó computable (h)","Diferencia (h)","Horas de más · a pagar (h)","Horas de menos · a descontar, a validar (h)","Horas en feriado · pago doble (h)","Extra desde casa (h)","Estado","Avisos"],
      filas: sue, totales:[3,4,5,6,7,8,9,10,11,12], formatos:{3:"0.00",4:"0.00",5:"0.00",6:"0.00",7:"0.00",8:"+0.00;-0.00;0.00",9:"0.00",10:"0.00",11:"0.00",12:"0.00"} },
    { nombre:"Resumen", columnas:["Persona","Sucursal","Días trabajados","Total (h)","Promedio por día (h)","Pactado (h)","Diferencia (h)","Días incompletos","Días sin fichaje","Para revisar","Horas extra desde casa (h)"],
      filas: E.map(x=>[x.nombre, x.sucursal, x.diasTrabajados, h2d39(x.total), h2d39(x.promedio), h2d39(x.esperado), h2d39(x.diferencia), x.incompletos||0, x.sinFichaje||0, x.revisar||0, h2d39(x.totalExtra||0)]),
      totales:[2,3,5,6,7,8,9,10], formatos:{3:"0.00",4:"0.00",5:"0.00",6:"+0.00;-0.00;0.00",10:"0.00"} },
    { nombre:"Detalle por día", columnas:["Persona","Fecha","Día","Estado","Entradas y salidas","Horas (h)","Horas extra desde casa (h)"],
      filas: E.flatMap(x=>(x.dias||[]).map(d=>[x.nombre, fmtF(d.fecha), d.dia||"", (estadoDiaTxt[d.estado]||d.estado)+(d.manual?" · manual":"")+(d.revisar?" · revisar":"")+(d.feriado&&d.estado==="trabajado"?" · trabajó en feriado":""), d.estado==="feriado" ? (d.feriado||"Feriado") : d.estado==="previo" ? "Se toma completo" : paresTxt(d.pares||[]), d.estado==="previo" ? h2d39(d.asumido) : h2d39(d.minutos), d.minutosExtra?h2d39(d.minutosExtra):null])),
      totales:[5,6], formatos:{5:"0.00",6:"0.00"} },
    { nombre:"Por semana", columnas:["Persona","Semana del","Horas (h)","Pactado (h)","Diferencia (h)"],
      filas: E.flatMap(x=>(x.semanas||[]).map(w=>[x.nombre, fmtF(w.semana), h2d39(w.minutos), h2d39(w.esperado), w.esperado==null?null:h2d39(w.minutos-w.esperado)])),
      totales:[2,3,4], formatos:{2:"0.00",3:"0.00",4:"+0.00;-0.00;0.00"} } ];
}
/* 3.9zz42 · Pedido de María (02/01/2027): Excel de horas para cerrar sueldos. Hoja «Fichajes» con cada día de cada persona (las celdas amarillas se completan:
   entrada, salida o «Día completo») y todo lo demás con fórmulas; hoja «Totales» que suma desde «Fichajes». Mismo criterio que la pantalla: lo que falta completar
   se toma completo en forma provisoria y queda marcado; el día sin fichaje resta; lo trabajado en feriado va aparte (pago doble) y no suma a la diferencia. */
function filasSueldos42(R){
  const E = R.empleados||[], rep = {}; E.forEach(x=>{ rep[x.nombre]=(rep[x.nombre]||0)+1; });
  const fr = t => { const m=/^(\d{1,2}):(\d{2})/.exec(t||""); return m ? (Number(m[1])*60+Number(m[2]))/1440 : null; };
  return E.map(x=>{
    const dias = (x.dias||[]).filter(d=>d.estado!=="libre"||(d.pares||[]).length), espera = d => !!d.abre && !d.vacaciones && !d.feriado && d.estado!=="vacaciones" && d.estado!=="libre";
    const n = dias.filter(d=>espera(d)&&d.estado!=="en_curso").length, porDia = x.esperado==null ? null : n ? x.esperado/n/60 : 0;
    return { nombre: rep[x.nombre]>1 ? `${x.nombre} (${x.legajo||x.uid})` : x.nombre, sucursal:x.sucursal||"", filas: dias.map(d=>{
      const P = (d.pares||[]).filter(q=>!q.extra), fer = d.feriado ? (d.ferTipo==="no_laborable" ? "No laborable: " : "Feriado: ")+d.feriado : "";
      const sit = fer || (d.estado==="previo" ? "Antes de usar la app" : d.estado==="vacaciones" ? "Vacaciones" : d.completo ? d.completo+" (jornada completa)" : !espera(d)&&P.length ? "Día que no le tocaba" : "Día de trabajo");
      return { fecha:d.fecha, dia:d.dia||"", sit, pares:P.map(q=>[fr(q.entrada),fr(q.salida)]), completo: d.estado==="previo"||!!d.completo, debio: porDia==null ? null : espera(d) ? porDia : 0,
        casa: d.minutosExtra ? d.minutosExtra/60 : 0, obs: [d.manual?"Fichaje manual":"", d.corregido?"Con corrección":"", d.revisar?"Ubicación para revisar":"", d.estado==="en_curso"?"Día en curso":""].filter(Boolean).join(" · ") }; }) };
  });
}
async function exportarSueldos42(R){
  await loadLibs("xlsx");
  const G = filasSueldos42(R), red = Math.max(1, Number(R.redondeo)||1), np = Math.max(2, ...G.flatMap(g=>g.filas.map(f=>f.pares.length)));
  const titulo = `Horas del ${fmtF(R.desde)} al ${fmtF(R.hasta)}`, wb = new ExcelJS.Workbook(); wb.creator="Hey Blackk"; wb.created=new Date(); wb.title=titulo;
  wb.calcProperties = {fullCalcOnLoad:true};
  const f0 = 5, lin = {style:"thin",color:{argb:"FFE0E0E6"}}, AMA = fill("FFFFF9DB"), r2 = v=>Math.round(v*100)/100;
  const pag = {orientation:"landscape", paperSize:9, fitToPage:true, fitToWidth:1, fitToHeight:0, printTitlesRow:"4:4", margins:{left:0.4,right:0.4,top:0.5,bottom:0.5,header:0.2,footer:0.2}};
  const armar = (nom, sub, cols, anchos, fijas) => { const ws = wb.addWorksheet(nom,{views:[{state:"frozen",ySplit:4,xSplit:fijas}],pageSetup:pag});
    ws.getCell("A1").value="Hey Blackk · "+titulo+" · "+nom; ws.getCell("A1").font={bold:true,size:14}; ws.getCell("A2").value=sub; ws.getCell("A2").font={size:11,color:{argb:"FF5F5F68"}};
    const h=ws.getRow(4); h.values=cols; h.height=36; h.eachCell(c=>{ c.font={bold:true,color:{argb:"FFFFFFFF"},size:10}; c.fill=fill("FF111113"); c.alignment={vertical:"middle",horizontal:"center",wrapText:true}; });
    anchos.forEach((w,i)=>{ ws.getColumn(i+1).width=w; }); return ws; };
  const colP = []; for (let i=0;i<np;i++) colP.push(i?`Entrada ${i+1}`:"Entrada", i?`Salida ${i+1}`:"Salida");
  const ws = armar("Fichajes", "Completá solo las celdas amarillas: la hora así, 17:30. Si el día se paga entero, elegí «Sí» en «Día completo». El resto se calcula solo.",
    ["Persona","Fecha","Día","Situación",...colP,"Día completo","Qué falta","Trabajó (h)","Debió trabajar (h)","Diferencia (h)","Acumulado (h)","Feriado · pago doble (h)","Extra desde casa (h)","Observaciones"],
    [24,12,7,42,...colP.map(()=>10),11,24,11,11,11,12,13,12,34], 2);
  const k0 = 4, kC = k0+2*np, L = { C:colL37(kC), Q:colL37(kC+1), T:colL37(kC+2), D:colL37(kC+3), X:colL37(kC+4), A:colL37(kC+5), F:colL37(kC+6), H:colL37(kC+7) }, nc = kC+9;
  const tot = []; let r = f0;
  G.forEach(g=>{ let ac = 0; const t = { nombre:g.nombre, sucursal:g.sucursal, n:0, debio:0, trab:0, dif:0, fer:0, casa:0, falta:0, sin:0 }; tot.push(t);
    g.filas.forEach((d,i)=>{
      const row = ws.getRow(r), PP = []; for (let q=0;q<np;q++) PP.push([colL37(k0+2*q)+r, colL37(k0+2*q+1)+r]);
      row.getCell(1).value=g.nombre; row.getCell(2).value=Math.round(Date.parse(d.fecha+"T00:00:00Z")/864e5)+25569; row.getCell(2).numFmt="dd/mm/yyyy"; row.getCell(3).value=d.dia; row.getCell(3).alignment={horizontal:"center"}; row.getCell(4).value=d.sit;
      for (let q=0;q<np;q++) for (let z=0;z<2;z++){ const c=row.getCell(k0+2*q+z+1), v=(d.pares[q]||[])[z]; if (v!=null) c.value=v; c.numFmt="hh:mm"; c.fill=AMA; c.alignment={horizontal:"center"};
        c.dataValidation={type:"decimal",operator:"between",formulae:[0,0.999999],allowBlank:true,showErrorMessage:true,errorTitle:"Hora",error:"Escribí la hora así: 17:30"}; }
      const cc=row.getCell(kC+1); if (d.completo) cc.value="Sí"; cc.fill=AMA; cc.alignment={horizontal:"center"}; cc.dataValidation={type:"list",allowBlank:true,formulae:['"Sí"'],showErrorMessage:true,errorTitle:"Día completo",error:"Elegí «Sí» o dejalo vacío"};
      // mismo cálculo que las fórmulas, para que el archivo se vea bien también en la vista previa del teléfono
      const suma = d.pares.reduce((a,[e,s])=>a+(e!=null&&s!=null?s-e:0),0), deb = d.debio, fer = d.sit.startsWith("Feriado"); let q="";
      if (!d.completo){ const m = d.pares.map(([e,s])=> e!=null&&s==null ? "Falta la salida" : e==null&&s!=null ? "Falta la entrada" : e!=null&&s<e ? "Salida antes que entrada" : "").find(Boolean); q = m || (deb>0 && !d.pares.length ? "Sin fichaje" : ""); }
      const pend = !!q && q!=="Sin fichaje", h = Math.round(suma*1440/red)*red/60, tr = d.completo ? Math.max(h,deb||0) : pend ? (deb||0) : h, df = deb==null ? "" : fer ? 0 : tr-deb; ac += df||0;
      const cs=L.C+r, qs=L.Q+r, ts=L.T+r, ds=L.D+r, si=`OR(${cs}="Sí",${cs}="Si")`, sumF=PP.map(([e,s])=>`IF(COUNT(${e},${s})=2,${s}-${e},0)`).join("+");
      const faltas = PP.map(([e,s])=>[`IF(AND(${e}<>"",${s}=""),"Falta la salida",IF(AND(${e}="",${s}<>""),"Falta la entrada",IF(AND(COUNT(${e},${s})=2,${s}<${e}),"Salida antes que entrada",`, ")))"]);
      const fQ = `IF(${si},"",${faltas.map(x=>x[0]).join("")}IF(AND(N(${ds})>0,COUNT(${PP[0][0]}:${PP[np-1][1]})=0),"Sin fichaje","")${faltas.map(x=>x[1]).join("")})`;
      const fH = red===1 ? `ROUND((${sumF})*1440,0)/60` : `ROUND((${sumF})*1440/${red},0)*${red}/60`;
      const pon = (j,f,res,fm)=>{ const c=row.getCell(j); c.value={formula:f,result:res}; if (fm) c.numFmt=fm; };
      pon(kC+2, fQ, q); pon(kC+3, `IF(${si},MAX(${fH},N(${ds})),IF(AND(${qs}<>"",${qs}<>"Sin fichaje"),N(${ds}),${fH}))`, tr, "0.00");
      const cd=row.getCell(kC+4); if (deb!=null) cd.value=Math.round(deb*1e6)/1e6; cd.numFmt="0.00";
      pon(kC+5, `IF(${ds}="","",IF(LEFT(D${r},7)="Feriado",0,ROUND(${ts}-${ds},4)))`, df===""?"":Math.round(df*1e4)/1e4, "+0.00;[Red]-0.00;0.00");
      pon(kC+6, `SUMIFS(${L.X}$${f0}:${L.X}${r},A$${f0}:A${r},A${r})`, Math.round(ac*1e4)/1e4, "+0.00;[Red]-0.00;0.00");
      pon(kC+7, `IF(LEFT(D${r},7)="Feriado",${ts},0)`, fer?tr:0, "0.00;-0.00;"); row.getCell(kC+8).value=r2(d.casa); row.getCell(kC+8).numFmt="0.00;-0.00;"; row.getCell(kC+9).value=d.obs;
      for (let k=1;k<=nc;k++) row.getCell(k).border={bottom:lin, ...(i?{}:{top:{style:"medium",color:{argb:"FF111113"}}})};
      if (tr>0 && !(d.completo && !d.pares.length)) t.n++; t.debio+=deb||0; t.trab+=fer?0:tr; t.dif+=df||0; t.fer+=fer?tr:0; t.casa+=r2(d.casa); if (pend) t.falta++; if (q==="Sin fichaje") t.sin++;
      r++; }); });
  const lr = Math.max(f0, r-1), rj = {type:"pattern",pattern:"solid",bgColor:{argb:"FFFECACA"}};
  for (let q=0;q<np;q++){ const e=colL37(k0+2*q), s=colL37(k0+2*q+1), no=`$${L.C}${f0}=""`;
    ws.addConditionalFormatting({ref:`${e}${f0}:${e}${lr}`,rules:[{type:"expression",priority:1,formulae:[`AND(${no},${e}${f0}="",${s}${f0}<>"")`],style:{fill:rj}}]});
    ws.addConditionalFormatting({ref:`${s}${f0}:${s}${lr}`,rules:[{type:"expression",priority:1,formulae:[`AND(${no},${s}${f0}="",${e}${f0}<>"")`],style:{fill:rj}}]}); }
  ws.addConditionalFormatting({ref:`${L.Q}${f0}:${L.Q}${lr}`,rules:[{type:"expression",priority:2,formulae:[`${L.Q}${f0}<>""`],style:{fill:rj,font:{bold:true,color:{argb:"FFB91C1C"}}}}]});
  ws.autoFilter={from:{row:4,column:1},to:{row:lr,column:nc}};
  const wt = armar("Totales", "Se calcula solo desde la hoja «Fichajes»: acá no hay que escribir nada. Cerrá a la persona cuando diga «Listo».",
    ["Persona","Sucursal","Días trabajados","Debió trabajar (h)","Trabajó (h)","Diferencia (h)","Diferencia (h:mm)","Horas a favor (h)","Horas en contra (h)","Feriado · pago doble (h)","Extra desde casa (h)","Días para completar","Días sin fichaje","Estado"], [26,12,11,12,11,12,12,11,11,13,12,12,11,34], 1);
  const rg = c=>`Fichajes!$${c}$${f0}:$${c}$${lr+100}`, hm42 = v=>{ const m=Math.round(Math.abs(v)*60); return (v<0&&m?"-":"+")+Math.floor(m/60)+":"+String(m%60).padStart(2,"0"); };
  tot.forEach((t,i)=>{ const k=f0+i, w=wt.getRow(k), A=`${rg("A")},$A${k}`, pon=(j,f,res,fm)=>{ const c=w.getCell(j); c.value={formula:f,result:typeof res==="number"?Math.round(res*1e4)/1e4:res}; if (fm) c.numFmt=fm; };
    w.getCell(1).value=t.nombre; w.getCell(1).font={bold:true}; w.getCell(2).value=t.sucursal;
    pon(3,`COUNTIFS(${A},${rg(L.T)},">0")-COUNTIFS(${A},${rg(L.T)},">0",${rg(L.C)},"S*",${rg("E")},"")`,t.n,"0"); pon(4,`SUMIFS(${rg(L.D)},${A})`,t.debio,"0.00"); pon(5,`SUMIFS(${rg(L.T)},${A})-J${k}`,t.trab,"0.00"); pon(6,`ROUND(SUMIFS(${rg(L.X)},${A}),2)`,r2(t.dif),"+0.00;[Red]-0.00;0.00");
    pon(7,`IF(ROUND(F${k}*60,0)<0,"-","+")&INT(ROUND(ABS(F${k})*60,0)/60)&":"&RIGHT("0"&MOD(ROUND(ABS(F${k})*60,0),60),2)`,hm42(r2(t.dif))); w.getCell(7).alignment={horizontal:"right"};
    pon(8,`MAX(F${k},0)`,Math.max(0,r2(t.dif)),"0.00"); pon(9,`MAX(-F${k},0)`,Math.max(0,-r2(t.dif)),"0.00"); pon(10,`SUMIFS(${rg(L.F)},${A})`,t.fer,"0.00"); pon(11,`SUMIFS(${rg(L.H)},${A})`,t.casa,"0.00");
    pon(13,`COUNTIFS(${A},${rg(L.Q)},"Sin fichaje")`,t.sin,"0"); pon(12,`COUNTIFS(${A},${rg(L.Q)},"?*")-M${k}`,t.falta,"0");
    pon(14,`IF(D${k}=0,"Falta cargar el horario pactado",IF(L${k}>0,"Falta completar entrada o salida",IF(M${k}>0,"Revisar días sin fichaje","Listo")))`, !t.debio?"Falta cargar el horario pactado":t.falta?"Falta completar entrada o salida":t.sin?"Revisar días sin fichaje":"Listo");
    for (let c=1;c<=14;c++) w.getCell(c).border={bottom:lin}; });
  const u = f0+Math.max(1,tot.length)-1, w = wt.getRow(u+1); w.getCell(1).value="TOTAL";
  [["C","n","0"],["D","debio","0.00"],["E","trab","0.00"],["F","dif","+0.00;[Red]-0.00;0.00"],["H",t=>Math.max(0,r2(t.dif)),"0.00"],["I",t=>Math.max(0,-r2(t.dif)),"0.00"],["J","fer","0.00"],["K","casa","0.00"],["L","falta","0"],["M","sin","0"]].forEach(([c,f,fm])=>{ const x=w.getCell(c);
    x.value={formula:`SUM(${c}${f0}:${c}${u})`,result:r2(tot.reduce((a,t)=>a+(typeof f==="function"?f(t):t[f]),0))}; x.numFmt=fm; });
  for (let c=1;c<=14;c++){ const x=w.getCell(c); x.font={bold:true}; x.fill=fill("FFF1F1F4"); x.border={top:{style:"medium",color:{argb:"FF111113"}}}; }
  wt.addConditionalFormatting({ref:`N${f0}:N${u}`,rules:[{type:"expression",priority:1,formulae:[`N${f0}="Listo"`],style:{fill:{type:"pattern",pattern:"solid",bgColor:{argb:"FFDCFCE7"}}}},{type:"expression",priority:2,formulae:[`N${f0}<>"Listo"`],style:{fill:{type:"pattern",pattern:"solid",bgColor:{argb:"FFFEF3C7"}}}}]});
  [ws,wt].forEach(z=>z.eachRow(f=>f.eachCell({includeEmpty:false},c=>{ c.font = Object.assign({size:11}, c.font||{}, {name:"Calibri"}); })));
  for (let k=f0;k<=u;k++) wt.getCell("N"+k).alignment={indent:1};
  const buf = await wb.xlsx.writeBuffer();
  guardar(`HeyBlackk_Horas_para_sueldos_${R.desde}_a_${R.hasta}_${sello37()}.xlsx`, new Blob([buf],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"}));
}
function botonHoras39(getR, fmt){
  const b = el("button",{class:"btn "+(fmt==="pdf"?"pdf":"xl"),type:"button",text:fmt==="pdf"?"⬇️ PDF":"⬇️ Excel"});
  b.onclick = async ()=>{ const R = typeof getR==="function" ? getR() : getR; if (!R || !(R.empleados||[]).length) return toast("No hay horas para descargar con estos filtros.");
    spinBtn(b, fmt==="pdf"?"Armando el PDF…":"Armando el Excel…");
    try{ if (fmt!=="pdf") await exportarSueldos42(R); else { const D = { titulo:`Horas del ${fmtF(R.desde)} al ${fmtF(R.hasta)}`, archivo:`HeyBlackk_Horas_${R.desde}_a_${R.hasta}`, actualizado:new Date().toISOString(), generado:new Date().toISOString(), por:(S.user&&S.user.nombre)||"", hojas:hojasHoras39(R) };
      await exportarPDF37(D); } }
    catch(e){ toast(e && e.message==="load" ? "No se pudo cargar el generador de archivos. Revisá internet y probá de nuevo." : msgErr(e)); } finally{ unspin(b); } };
  return b;
}
/* ===================== Auditoría (se conserva el flujo existente; fotos por punto y acciones correctivas) ===================== */
const MAX_FOTOS = 12;
function vAuditoria(main){
  const items = [];
  if (tiene("auditar")) items.push(["auditar","📝 Auditar"]);
  if (tiene("auditoria")) items.push(["registro","🗂️ Registro"], ["indicadores","📊 Indicadores"]);
  if (tiene("acciones")) items.push(["acciones","🛠️ Acciones correctivas"]);
  tabs(main, items, null, (id, body)=>({auditar:vAuditar, registro:vRegistroAud, indicadores:vKpiAud, acciones:vAcciones})[id](body));
}
async function asegurarRegistro(force){
  if (S.lista.length && !force) return;
  const r = await apiS("getRegistro");   // trae también las acciones correctivas (una sola llamada)
  S.lista = (r.lista||[]).sort((a,b)=>(b.fecha||"").localeCompare(a.fecha||"")||(b.creado||"").localeCompare(a.creado||""));
  S.params = {...DEF,...r.params};
  if (tiene("acciones")) S.acciones = Array.isArray(r.acciones) ? r.acciones : [];
}

/* ----- Auditar ----- */
function blankForm(){ const f={puntajes:{},coment:{},inf:{},perchero:{estado:null,coment:""},stock10:null,stock10Err:null}; PUNTOS.forEach(p=>{f.inf[p.k]=0;}); return f; }
const PERCH = {ok:["✅","OK",5], obs:["🟡","Con observaciones",3], mal:["❌","Mal",1]};
/* 3.9 · «Otros» es opcional. El perchero suma al promedio en pantalla; el control de stock se suma al guardar
   (el conteo es a ciegas: el sistema se compara en el servidor). */
function calc(f=S.form){
  f.perchero = f.perchero || {estado:null,coment:""};
  const req = PUNTOS.filter(p=>!p.opcional);
  const vals = PUNTOS.map(p=>f.puntajes[p.k]).filter(v=>v); if (f.perchero.estado) vals.push(PERCH[f.perchero.estado][2]);
  const prom = vals.length ? vals.reduce((a,b)=>a+b,0)/vals.length : null;
  const tot = PUNTOS.reduce((a,p)=>a+(f.inf[p.k]||0),0) + (f.perchero.estado==="mal"?1:0);
  const st = f.stock10, stockOk = !!f.stock10Err || !!(st && st.items.every(it=>st.conteos[it.codigo]!=="" && st.conteos[it.codigo]!=null && Number(st.conteos[it.codigo])>=0));
  const hechos = req.filter(p=>f.puntajes[p.k]).length + (f.perchero.estado?1:0) + (stockOk?1:0), total = req.length + 2;
  return {n:hechos, total, prom, tot, stockOk, completo: hechos===total};
}
function saveDraft(){ lsSet("hb_draft3",{form:S.form, fecha:$("f-fecha")&&$("f-fecha").value, dias:$("f-dias")&&$("f-dias").value, gen:$("f-general")&&$("f-general").value}); }
function vAuditar(body){
  const d = lsGet("hb_draft3");
  S.form = d && d.form ? d.form : blankForm(); S.fotos = S.fotos || [];
  // 3.9i · Un borrador guardado por una versión anterior no tiene perchero ni control de stock: se completan para que se vean.
  const bf = blankForm(); ["puntajes","coment","inf"].forEach(k=>{ if (!S.form[k] || typeof S.form[k]!=="object") S.form[k]=bf[k]; });
  if (!S.form.perchero || typeof S.form.perchero!=="object") S.form.perchero = bf.perchero;
  if (S.form.stock10===undefined) S.form.stock10 = null; if (S.form.stock10Err===undefined) S.form.stock10Err = null;
  if (S.form.stock10 && (!Array.isArray(S.form.stock10.items) || !S.form.stock10.conteos)) S.form.stock10 = null;
  const fecha = el("input",{type:"date",id:"f-fecha",value:(d&&d.fecha)||hoy(),max:hoy()});
  const dias = el("input",{type:"number",id:"f-dias",min:"0",max:"999",inputmode:"numeric",placeholder:"Ej.: 3",value:(d&&d.dias)||""});
  const gen = el("textarea",{id:"f-general",maxlength:"600",placeholder:"Observaciones generales, recomendaciones y mensaje para el equipo"}); gen.value=(d&&d.gen)||"";
  [fecha,dias,gen].forEach(x=>x.addEventListener("input",saveDraft));
  const puntos = el("div",{class:"puntos",id:"puntos"});
  const generales = el("div",{class:"fotos",id:"fotos-general"});
  const bar = el("div",{class:"resultbar",id:"resultbar"},
    el("div",{}, el("div",{class:"big",id:"r-prom"},"–",el("small",{text:" / 5"})), el("div",{class:"rlabel",id:"r-label",text:"⏳ Falta completar"})),
    el("span",{class:"pill",id:"r-inf",hidden:true}), el("div",{class:"meter"},el("i",{id:"r-meter"})), el("span",{class:"mono",id:"r-count",style:"font-size:12px"}),
    el("button",{class:"btn primary",type:"button",id:"btn-enviar",text:"✔ Validar y enviar",onclick:enviar}));
  body.append(
    el("div",{class:"card"}, el("h2",{text:"Nueva auditoría · Palermo"}), el("p",{class:"lead",text:`Auditor: ${S.user.nombre} (queda registrado con tu usuario).`}), el("p",{class:"hint",text:`Versión de la app ${typeof APP_V!=="undefined"?APP_V:""} · 9 puntos: los 7 de siempre («Otros» es opcional) + Perchero del showroom + Control de 10 artículos al azar.`}),
      el("div",{class:"grid2"}, el("label",{class:"f"},"📅 Fecha",fecha), el("label",{class:"f"},"📦 Días del pedido más viejo sin retirar",dias))),
    puntos,
    el("div",{class:"card"}, el("h3",{text:"💬 Comentario general"}), gen, el("h3",{style:"margin-top:14px",text:"📷 Fotos generales"}), generales),
    el("div",{id:"sent",hidden:true}), bar);
  buildPuntos(); renderFotos(); onChange();
}
function buildPuntos(){
  const box=$("puntos"); box.textContent="";
  PUNTOS.forEach((p,i)=>{
    const card = el("div",{class:"punto","data-s":S.form.puntajes[p.k]||null});
    const sc = el("div",{class:"score",role:"group","aria-label":"Puntaje "+p.l});
    for (let v=1; v<=5; v++) sc.append(el("button",{type:"button","data-v":v,"aria-pressed":S.form.puntajes[p.k]===v?"true":"false",
      onclick:()=>{ S.form.puntajes[p.k]=v; card.setAttribute("data-s",v); [...sc.children].forEach(b=>b.setAttribute("aria-pressed", b.dataset.v==v?"true":"false")); onChange(); }},
      el("span",{class:"n",text:EMO[v]+" "+v}), el("span",{class:"t",text:ETIQ[v]})));
    const com = el("input",{type:"text",maxlength:"200",placeholder:"💬 Observación (opcional)",value:S.form.coment[p.k]||"","aria-label":"Observación "+p.l, oninput:e=>{S.form.coment[p.k]=e.target.value; saveDraft();}});
    const num = el("input",{type:"number",min:"0",max:"999",inputmode:"numeric",value:S.form.inf[p.k]||0,"aria-label":"Infracciones "+p.inf, oninput:e=>{S.form.inf[p.k]=Math.max(0,parseInt(e.target.value)||0); onChange();}});
    const step = d => { num.value = Math.max(0,(parseInt(num.value)||0)+d); num.dispatchEvent(new Event("input")); };
    card.append(
      el("div",{class:"punto-head"}, el("b",{}, el("span",{class:"em",text:p.e}), p.l, p.opcional?el("span",{class:"pill",style:"margin-left:6px",text:"opcional"}):null), el("span",{class:"idx",text:(i+1)+"/"+(PUNTOS.length+2)})), sc,
      el("div",{class:"punto-extra"}, com, el("div",{class:"inf"}, el("div",{class:"stepper"}, el("button",{type:"button","aria-label":"Restar",onclick:()=>step(-1),text:"−"}), num, el("button",{type:"button","aria-label":"Sumar",onclick:()=>step(1),text:"+"})), el("span",{text:"Infracciones"}))),
      el("div",{class:"fotos","data-punto":p.k}));
    box.append(card);
  });
  try { box.append(cardPerchero()); } catch(e){ S.form.perchero = {estado:null,coment:""}; box.append(cardPerchero()); }
  box.append(el("div",{class:"punto",id:"p-stock10"}));
  try { pintarStock10(); } catch(e){ S.form.stock10 = null; S.form.stock10Err = null; pintarStock10(); }
}
/* 3.9 · Perchero del showroom: OK / Con observaciones / Mal + comentario + foto */
function cardPerchero(){
  const f = S.form.perchero, card = el("div",{class:"punto","data-s":f.estado?PERCH[f.estado][2]:null});
  const g = el("div",{class:"row seg38",role:"group","aria-label":"Estado del perchero"});
  Object.keys(PERCH).forEach(k=>g.append(el("button",{class:"btn",type:"button","aria-pressed":String(f.estado===k),text:PERCH[k][0]+" "+PERCH[k][1],
    onclick:()=>{ f.estado=k; card.setAttribute("data-s",PERCH[k][2]); [...g.children].forEach(b=>b.setAttribute("aria-pressed",String(b.textContent.endsWith(PERCH[k][1])))); onChange(); }})));
  const com = el("input",{type:"text",maxlength:"300",placeholder:"💬 Comentario (estado y colocación del perchero)",value:f.coment||"","aria-label":"Comentario del perchero",oninput:e=>{f.coment=e.target.value; saveDraft();}});
  card.append(el("div",{class:"punto-head"}, el("b",{}, el("span",{class:"em",text:"🧥"}), "Perchero del showroom de Palermo"), el("span",{class:"idx",text:(PUNTOS.length+1)+"/"+(PUNTOS.length+2)})),
    el("p",{class:"hint",style:"margin:4px 0",text:"Estado y colocación: orden por modelo y talle, sin prendas caídas ni amontonadas."}), g, el("div",{class:"punto-extra"}, com), el("div",{class:"fotos","data-punto":"perchero"}));
  return card;
}
/* 3.9 · Control de 10 artículos al azar (stock de HB Palermo en Contabilium). Conteo a ciegas. */
function pintarStock10(){
  const card = $("p-stock10"); if (!card) return; card.textContent="";
  const st = S.form.stock10;
  card.append(el("div",{class:"punto-head"}, el("b",{}, el("span",{class:"em",text:"🔢"}), "Control de 10 artículos al azar"), el("span",{class:"idx",text:(PUNTOS.length+2)+"/"+(PUNTOS.length+2)})),
    el("p",{class:"hint",style:"margin:4px 0",text:"La app elige 10 artículos con stock en HB Palermo (Contabilium). Contá lo que hay físicamente: el stock del sistema se compara al guardar."}));
  const sortear = async b => { spinBtn(b,"Sorteando… (la primera vez del día puede tardar un minuto)");
    try{ const r = await apiS("auditoriaSorteo10"); S.form.stock10 = {id:r.id, items:r.items, conteos:{}}; S.form.stock10Err=null; saveDraft(); pintarStock10(); onChange(); }
    catch(e){ S.form.stock10Err = msgErr(e); saveDraft(); pintarStock10(); onChange(); } };
  if (!st){
    const b = el("button",{class:"btn primary",type:"button",text:"🎲 Sortear 10 artículos"}); b.onclick=()=>sortear(b);
    card.append(el("div",{class:"row"}, b));
    if (S.form.stock10Err) card.append(el("div",{class:"notice warn",text:"No se pudo sortear: "+S.form.stock10Err+" Podés guardar la auditoría igual; el control queda sin datos."}));
    return;
  }
  const tb = el("tbody");
  st.items.forEach(it=>{ const inp = el("input",{type:"number",min:"0",max:"999",inputmode:"numeric",class:"cnt38",value:st.conteos[it.codigo]??"","aria-label":"Contados de "+it.codigo,
      oninput:e=>{ st.conteos[it.codigo] = e.target.value===""?"":Math.max(0,parseInt(e.target.value)||0); saveDraft(); onChange(); }});
    tb.append(el("tr",{}, el("td",{}, el("b",{text:it.descripcion}), el("div",{class:"hint mono",text:`${it.codigo} · talle ${it.talle} · ${it.color}`})), el("td",{class:"n"}, inp))); });
  const otra = el("button",{class:"btn sm",type:"button",text:"🎲 Sortear de nuevo"}); otra.onclick=()=>{ if (confirm("¿Sortear otros 10 artículos? Se pierden los conteos cargados.")) sortear(otra); };
  card.append(el("div",{class:"tablewrap"}, el("table",{class:"compact"}, el("thead",{}, el("tr",{}, el("th",{text:"Artículo"}), el("th",{class:"n",text:"Contados"}))), tb)),
    el("div",{class:"row"}, el("span",{class:"hint",text:"El sorteo vale 6 horas."}), el("span",{class:"spacer"}), otra));
}
function renderFotos(){
  document.querySelectorAll(".fotos[data-punto], #fotos-general").forEach(b=>b.textContent="");
  const cont = k => k==="general" ? $("fotos-general") : document.querySelector(`.fotos[data-punto="${k}"]`);
  S.fotos.forEach((f,i)=>{ const c=cont(f.punto); if (c) c.append(el("div",{class:"foto"}, el("img",{src:f.data,alt:"Evidencia"}), el("button",{type:"button","aria-label":"Quitar foto",text:"×",onclick:()=>{S.fotos.splice(i,1);renderFotos();}}))); });
  ["general",...PUNTOS.map(p=>p.k),"perchero"].forEach(k=>{ const c=cont(k); if (c && S.fotos.length<MAX_FOTOS) c.append(el("button",{class:"addfoto",type:"button",text:"📷 Foto",onclick:async()=>{ const d=await elegirFoto(false); if(d){ S.fotos.push({punto:k,data:d}); renderFotos(); } }})); });
}
function onChange(){
  if (!$("r-prom")) return;
  const c = calc();
  $("r-prom").firstChild.textContent = c.prom==null?"–":fmt1(c.prom);
  const r = c.completo ? resAud(c.prom) : null;
  $("resultbar").setAttribute("data-r", r||"");
  $("r-label").textContent = r ? REMO[r]+" "+r : "⏳ Falta completar";
  const ip=$("r-inf"); ip.hidden = c.tot===0 && !c.completo; const rc=resChk(c.tot); ip.className="pill "+cls(rc); ip.textContent="Checklist: "+c.tot+" infracc. · "+rc;
  $("r-meter").style.width = (c.n/c.total*100)+"%";
  $("r-count").textContent = c.n+" de "+c.total;
  $("btn-enviar").disabled = !c.completo;
  saveDraft();
}
function mensaje(rec){
  const p=S.params;
  let m = `Equipo Palermo: auditoría del ${fmtF(rec.fecha)} realizada por ${rec.auditor}. Puntaje promedio: ${fmt1(rec.promedio)} de 5. `;
  m += (rec.resultado==="Excelente"?p.mExc:rec.resultado==="Advertencia"?p.mAdv:p.mRec)||"";
  const flojos = PUNTOS_ALL.filter(x=>rec.puntajes[x.k]&&rec.puntajes[x.k]<=2).map(x=>`${x.l} (${rec.puntajes[x.k]})`);
  if (flojos.length) m += `\nPuntos a corregir: ${flojos.join(", ")}.`;
  const infs = PUNTOS_ALL.filter(x=>rec.infracciones && rec.infracciones[x.k]>0).map(x=>`${x.inf.toLowerCase()}: ${rec.infracciones[x.k]}`);
  if (infs.length) m += `\nSe detectaron ${rec.totalInfracciones} infracciones (${infs.join(", ")}).`;
  if (rec.diasPedido!=null && rec.diasPedido>p.diasMax) m += `\nHay un pedido con ${rec.diasPedido} días sin retirar (límite ${p.diasMax}): avisar y gestionar hoy.`;
  if (rec.perchero && rec.perchero.estado!=="ok") m += `\nPerchero del showroom: ${rec.perchero.texto}${rec.perchero.comentario?" ("+rec.perchero.comentario+")":""}.`;
  if (rec.stock10) m += `\nControl de stock (10 artículos al azar): coinciden ${rec.stock10.coinciden} de ${rec.stock10.total} (${rec.stock10.exactitud} % de exactitud)${rec.stock10.faltantes?`, ${rec.stock10.faltantes} u faltantes`:""}${rec.stock10.sobrantes?`, ${rec.stock10.sobrantes} u de más`:""}.`;
  if (rec.comentarioGeneral) m += `\nComentario: ${rec.comentarioGeneral}`;
  return m;
}
async function enviar(){
  const c=calc(); if (!c.completo) return;
  const btn=$("btn-enviar"); spinBtn(btn,"Enviando…");
  const st = S.form.stock10;
  const data = { fecha:$("f-fecha").value||hoy(), puntajes:{...S.form.puntajes}, infracciones:{...S.form.inf}, comentarios:{...S.form.coment}, diasPedido:$("f-dias").value, comentarioGeneral:$("f-general").value,
    perchero:{estado:S.form.perchero.estado, comentario:S.form.perchero.coment||""}, stock10: st ? {id:st.id, items:st.items, conteos:st.conteos} : null, stock10SinDatos: !st && !!S.form.stock10Err };
  const enviadas = S.fotos.length;
  try {
    const rec = await apiS("guardarAuditoria", data, S.fotos.map(f=>({punto:f.punto,data:f.data})));
    const guardadas = (rec.fotos||[]).length;
    const sent=$("sent"); sent.textContent="";
    sent.append(el("div",{class:"card"}, el("div",{class:"sent-head"}, el("span",{class:"em",text:REMO[rec.resultado]}), el("div",{}, el("h2",{text:"Auditoría registrada"}), el("p",{class:"lead",style:"margin:0",text:`${fmtF(rec.fecha)} · ${rec.auditor} · ${fmt1(rec.promedio)} / 5 · ${rec.resultado}`}))),
      el("div",{class:"notice "+(guardadas===enviadas?"ok":"warn"),text: guardadas===enviadas ? `📷 ${guardadas} foto(s) guardada(s) y asociadas a su punto.` : `⚠️ Se guardaron ${guardadas} de ${enviadas} fotos. Las que no eran imágenes válidas se descartaron.`}),
      rec.stock10 ? resumenStock10(rec.stock10) : null,
      el("div",{class:"msgbox",text:mensaje(rec)}), el("div",{class:"row"}, el("button",{class:"btn",type:"button",text:"📋 Copiar mensaje para el equipo",onclick:()=>copiar(mensaje(rec),"Mensaje copiado")}))));
    sent.hidden=false;
    try{ localStorage.removeItem("hb_draft3"); }catch(e){}
    S.form=blankForm(); S.fotos=[]; $("f-dias").value=""; $("f-general").value=""; $("f-fecha").value=hoy(); buildPuntos(); renderFotos();
    S.lista.unshift(rec); sent.scrollIntoView({behavior:"smooth",block:"start"}); toast("✅ Auditoría registrada");
  } catch(e){ toast("No se pudo enviar: "+msgErr(e)+" El borrador quedó guardado (las fotos no)."); }
  finally { unspin(btn); onChange(); }
}

/* ----- Registro de auditorías ----- */
function filtReg(){
  const d=$("rf-desde")?.value, h=$("rf-hasta")?.value, r=$("rf-res")?.value, q=($("rf-q")?.value||"").trim().toLowerCase();
  return S.lista.filter(a=>(!d||a.fecha>=d)&&(!h||a.fecha<=h)&&(!r||a.resultado===r)&&
    (!q || (a.auditor||"").toLowerCase().includes(q) || (a.comentarioGeneral||"").toLowerCase().includes(q) || Object.values(a.comentarios||{}).some(c=>String(c).toLowerCase().includes(q))));
}
async function vRegistroAud(body){
  body.append(el("div",{class:"card empty"}, el("span",{class:"spin"})," Cargando registro…"));
  try{ await asegurarRegistro(true); }catch(e){ body.textContent=""; return body.append(el("div",{class:"card notice bad",text:msgErr(e)})); }
  body.textContent="";
  const res = el("select",{id:"rf-res"}, el("option",{value:"",text:"Todos"}), ...["Excelente","Advertencia","Reclamo"].map(r=>el("option",{value:r,text:REMO[r]+" "+r})));
  const tb = el("tbody",{id:"reg-body"}), lead = el("p",{class:"lead",id:"reg-lead"});
  const filtros = el("div",{class:"grid2"}, el("label",{class:"f"},"Desde",el("input",{type:"date",id:"rf-desde"})), el("label",{class:"f"},"Hasta",el("input",{type:"date",id:"rf-hasta"})),
    el("label",{class:"f"},"Resultado",res), el("label",{class:"f"},"Buscar",el("input",{type:"search",id:"rf-q",placeholder:"Auditor o comentario"})));
  filtros.addEventListener("input",()=>pintarReg()); filtros.addEventListener("change",()=>pintarReg());
  body.append(el("div",{class:"card"}, el("h2",{text:"Registro de auditorías"}), lead, filtros,
      el("div",{class:"row",style:"margin-top:10px"}, el("button",{class:"btn xl",type:"button",text:"⬇️ Excel",onclick:exportXLSX}), el("button",{class:"btn pdf",type:"button",text:"⬇️ PDF",onclick:exportPDF}),
        el("button",{class:"btn",type:"button",text:"↻ Actualizar",onclick:async()=>{ await asegurarRegistro(true); pintarReg(); toast("Registro actualizado"); }}),
        el("span",{class:"mono",id:"exp-status",style:"font-size:12px;color:var(--muted)"})),
      el("div",{class:"tablewrap",style:"margin-top:12px"}, el("table",{}, el("thead",{},el("tr",{}, ...["Fecha","Auditor","Prom.","Resultado","Infr.","Checklist","Días ped.","📷"].map((x,i)=>el("th",{class:[2,4,6].includes(i)?"n":null,text:x})))), tb))),
    el("div",{class:"card detcard",id:"reg-det",hidden:true}),
    vaciarCard());
  pintarReg();
}
function pintarReg(){
  const rows = filtReg(), tb=$("reg-body"); if (!tb) return; tb.textContent="";
  $("reg-lead").textContent = `${rows.length} auditoría${rows.length===1?"":"s"} · tocá una fila para ver puntos, observaciones, fotos y acciones`;
  if (!rows.length){ tb.append(el("tr",{},el("td",{colspan:"8",class:"empty",text: S.lista.length? "Ninguna auditoría coincide con los filtros." : "Todavía no hay auditorías."}))); return; }
  rows.forEach(a=>{
    const open=S.openRow===a.id, tog=()=>{S.openRow=open?null:a.id;pintarReg();};
    tb.append(el("tr",{class:"clk"+(open?" sel":""),tabindex:"0",onclick:()=>{ tog(); if(!open) setTimeout(()=>$("reg-det").scrollIntoView({behavior:"smooth",block:"start"}),30); },onkeydown:e=>{if(e.key==="Enter")tog();}},
      el("td",{class:"mono",text:fmtF(a.fecha)}), el("td",{text:a.auditor}), el("td",{class:"n"},el("b",{text:fmt1(a.promedio)})),
      el("td",{},el("span",{class:"pill "+cls(a.resultado),text:(REMO[a.resultado]||"")+" "+a.resultado})), el("td",{class:"n",text:a.totalInfracciones??0}),
      el("td",{},a.resultadoChecklist?el("span",{class:"pill "+cls(a.resultadoChecklist),text:a.resultadoChecklist}):null),
      el("td",{class:"n",style:a.pedidoFueraDePlazo?"color:var(--bad);font-weight:700":null,text:a.diasPedido??"–"}), el("td",{text:(a.fotos||[]).length||""})));
  });
  const det=$("reg-det"); det.textContent="";
  const sel = rows.find(a=>a.id===S.openRow);
  if (sel){ det.append(el("div",{class:"row"}, el("h3",{style:"margin:0",text:`Detalle · ${fmtF(sel.fecha)} · ${sel.auditor}`}), el("span",{class:"spacer"}), el("button",{class:"btn sm",type:"button",text:"Cerrar detalle",onclick:()=>{S.openRow=null;pintarReg();}})), detalleAud(sel)); det.hidden=false; }
  else det.hidden=true;
}
/* Resumen del control de stock: en pantalla solo coincidencias, exactitud y las diferencias (el detalle completo, en Excel/PDF). */
function resumenStock10(x){
  const dif = x.items.filter(i=>i.diferencia);
  return el("div",{class:"notice "+(x.exactitud>=90?"ok":x.exactitud>=70?"warn":"bad")},
    el("b",{text:`🔢 Control de stock: coinciden ${x.coinciden} de ${x.total} · ${x.exactitud} % de exactitud`}),
    dif.length ? el("ul",{class:"lista-avisos"}, dif.map(i=>el("li",{text:`${i.descripcion} (${i.codigo}, talle ${i.talle}): sistema ${i.sistema}, contado ${i.contado} → ${i.diferencia<0?"faltan "+(-i.diferencia):"sobran "+i.diferencia}`}))) : el("div",{text:"Sin diferencias."}));
}
function detalleAud(a){
  const fotosDe = k => (a.fotos||[]).map((id,i)=>({id, punto:(a.fotoPuntos||[])[i]||"general"})).filter(f=>f.punto===k);
  const acc = (S.acciones||[]).filter(x=>x.auditId===a.id);
  const g = el("div",{class:"dpuntos"});
  PUNTOS_ALL.filter(p=>a.puntajes?.[p.k]!=null || !p.opcional && !PUNTOS_EXTRA.includes(p)).forEach(p=>{ const v=a.puntajes?.[p.k], fs=fotosDe(p.k), ac=acc.filter(x=>x.punto===p.k);
    g.append(el("div",{class:"dpunto"}, el("div",{class:"row",style:"gap:8px"}, scChip(v), el("b",{text:p.e+" "+p.l})),
      (a.infracciones?.[p.k]>0)? el("div",{style:"color:var(--bad);font-size:13px",text:a.infracciones[p.k]+" infracciones"}):null,
      a.comentarios?.[p.k]? el("div",{class:"obs",text:"💬 "+a.comentarios[p.k]}):null,
      fs.length ? el("div",{class:"fotos"}, fs.map((f,i)=>miniFoto("getFoto", f.id, `${p.l} · ${fmtF(a.fecha)} · foto ${i+1}`))) : null,
      ac.map(x=>el("div",{class:"accmini"}, el("span",{class:"pill "+(x.estado==="resuelta"?"ok":x.vence&&x.vence<hoy()?"bad":"warn"),text:x.estado}), " ", x.descripcion, x.vence?` · vence ${fmtF(x.vence)}`:"", x.responsable?` · ${x.responsable}`:""))));
  });
  const box = el("div",{class:"dl"}, el("div",{class:"row"}, el("span",{text:`📅 ${fmtF(a.fecha)} · 👤 ${a.auditor}`}), el("span",{class:"spacer"}), el("span",{class:"mono hint",text:a.creado?"Cargada "+fechaHora(a.creado):""})), g);
  const gen = fotosDe("general");
  if (a.stock10) box.append(resumenStock10(a.stock10));
  if (a.comentarioGeneral) box.append(el("div",{},el("b",{text:"💬 Comentario general: "}),a.comentarioGeneral));
  if (gen.length) box.append(el("div",{}, el("b",{text:"📷 Fotos generales"}), el("div",{class:"fotos"}, gen.map((f,i)=>miniFoto("getFoto", f.id, `General · ${fmtF(a.fecha)} · foto ${i+1}`)))));
  const sueltas = acc.filter(x=>!PUNTOS_ALL.some(p=>p.k===x.punto));
  if (sueltas.length) box.append(el("div",{}, el("b",{text:"🛠️ Acciones correctivas"}), sueltas.map(x=>el("div",{class:"accmini",text:`${x.estado} · ${x.descripcion}`}))));
  const msg = mensaje(a);
  box.append(el("div",{class:"row"},
    el("button",{class:"btn sm",type:"button",text:"📋 Copiar mensaje",onclick:e=>{e.stopPropagation(); copiar(msg,"Mensaje copiado");}}),
    tiene("acciones") ? el("button",{class:"btn sm",type:"button",text:"➕ Acción correctiva",onclick:e=>{e.stopPropagation(); nuevaAccion(a);}}) : null,
    el("span",{class:"spacer"}),
    el("button",{class:"btn sm danger",type:"button",text:"🗑 Eliminar",onclick:async e=>{ e.stopPropagation();
      if (!await confirmar("¿Eliminar esta auditoría? Sus fotos van a la papelera de Drive y queda registrado en el historial.","Eliminar",true)) return;
      try{ await apiS("eliminarAuditoria",a.id); S.lista=S.lista.filter(x=>x.id!==a.id); S.openRow=null; pintarReg(); toast("Auditoría eliminada"); }catch(err){ toast(msgErr(err)); } }})));
  return box;
}
function nuevaAccion(a){
  const punto = el("select",{}, el("option",{value:"general",text:"General"}), ...PUNTOS_ALL.map(p=>el("option",{value:p.k,text:p.e+" "+p.l,selected:a.puntajes&&a.puntajes[p.k]<=2})));
  const d = el("textarea",{maxlength:"300",placeholder:"Qué hay que corregir"}), r = el("input",{type:"text",maxlength:"60",placeholder:"Responsable"}), v = el("input",{type:"date",min:hoy()});
  const ok = el("button",{class:"btn primary",type:"button",text:"Crear acción"});
  const m = modal(el("div",{class:"grid"}, el("h2",{text:"Acción correctiva · auditoría "+fmtF(a.fecha)}), el("label",{class:"f"},"Punto",punto), el("label",{class:"f"},"Acción",d),
    el("div",{class:"grid2"}, el("label",{class:"f"},"Responsable",r), el("label",{class:"f"},"Fecha límite",v)), el("div",{class:"row"}, ok, el("button",{class:"btn",type:"button",text:"Cancelar",onclick:()=>m.cerrar()}))));
  ok.onclick = async ()=>{ spinBtn(ok); try{ const x = await apiS("crearAccion",{auditId:a.id,punto:punto.value,descripcion:d.value,responsable:r.value,vence:v.value}); S.acciones.push(x); m.cerrar(); pintarReg(); toast("✅ Acción creada"); }catch(e){ unspin(ok); toast(msgErr(e)); } };
}
function vaciarCard(){
  const box = el("div",{class:"card"}, el("h3",{text:"🧹 Vaciar registro de auditorías"}),
    el("p",{class:"lead",text:"Antes de vaciar se descargan a tu computadora el Excel y el PDF completos del registro (y queda además una copia de respaldo interna). Las fotos se conservan y la acción queda en el historial. Requiere confirmar tu PIN."}));
  box.append(el("button",{class:"btn danger",type:"button",text:"Vaciar con respaldo",onclick:async()=>{
    if (!await confirmar(`¿Vaciar ${S.lista.length} auditorías? Se guarda un respaldo antes.`,"Vaciar",true)) return;
    try{ const todo = S.lista.slice();   // 3.9w · copia local (Excel + PDF) antes de vaciar: sin links de Drive
      if (todo.length){ await loadLibs("xlsx"); guardar(`HeyBlackk_Auditorias_Palermo_respaldo_${hoy()}.xlsx`, new Blob([await buildXLSX(todo)],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"}));
        await loadLibs("pdf"); guardar(`HeyBlackk_Auditorias_Palermo_respaldo_${hoy()}.pdf`, buildPDF(todo)); }
      const r = await apiS("vaciarRegistro"); S.lista=[]; pintarReg(); box.append(el("div",{class:"notice ok"},`Se vaciaron ${r.borradas} auditorías. El Excel y el PDF de respaldo se descargaron en tu computadora.`)); }
    catch(e){ toast(msgErr(e)); } }}));
  return box;
}

/* ----- Indicadores de auditoría (los existentes) ----- */
async function vKpiAud(body){
  body.append(el("div",{class:"card empty"}, el("span",{class:"spin"})," Cargando…"));
  try{ await asegurarRegistro(); }catch(e){ body.textContent=""; return body.append(el("div",{class:"card notice bad",text:msgErr(e)})); }
  body.textContent="";
  const per = el("select",{id:"kf-per"}, el("option",{value:"30",text:"Últimos 30 días"}), el("option",{value:"90",text:"Últimos 90 días"}), el("option",{value:"365",text:"Último año"}), el("option",{value:"",text:"Todo",selected:true}));
  per.onchange = renderKPI;
  body.append(el("div",{class:"card row"}, el("label",{class:"f"},"Período",per), el("p",{class:"lead",id:"kpi-lead",style:"margin:0"})), el("div",{class:"stack",id:"kpi-body"}));
  renderKPI();
}

/* ----- Acciones correctivas ----- */
async function vAcciones(body){
  let L; try{ L = await apiS("listarAcciones"); S.acciones=L; }catch(e){ return body.append(el("div",{class:"card notice bad",text:msgErr(e)})); }
  const tb = el("tbody");
  const pintar = ()=>{ tb.textContent="";
    L.slice().sort((a,b)=>(a.estado==="resuelta"||a.estado==="descartada"?1:0)-(b.estado==="resuelta"||b.estado==="descartada"?1:0)||(a.vence||"9").localeCompare(b.vence||"9")).forEach(x=>{
      const venc = x.vence && x.vence<hoy() && (x.estado==="abierta"||x.estado==="en_curso");
      const sel = el("select",{"aria-label":"Estado"}, ...["abierta","en_curso","resuelta","descartada"].map(v=>el("option",{value:v,text:v,selected:x.estado===v})));
      sel.onchange = async ()=>{ let foto=null; if (sel.value==="resuelta" && await confirmar("¿Agregar una foto como evidencia de la resolución?","Sacar foto")) foto = await elegirFoto(false);
        try{ const n = await apiS("actualizarAccion", x.id, sel.value, "", foto); Object.assign(x,n); pintar(); toast("Acción actualizada"); }catch(e){ toast(msgErr(e)); sel.value=x.estado; } };
      const p = PUNTOS.find(q=>q.k===x.punto);
      tb.append(el("tr",{}, el("td",{text:p?p.e+" "+p.l:"General"}), el("td",{text:x.descripcion}), el("td",{text:x.responsable||""}),
        el("td",{class:"mono",style:venc?"color:var(--bad);font-weight:700":null,text:x.vence?fmtF(x.vence)+(venc?" ⚠️":""):"—"}), el("td",{},sel),
        el("td",{}, (x.evidencia||[]).length ? el("div",{class:"fotos"}, x.evidencia.map((id,i)=>miniFoto("getFoto", id, "Evidencia de resolución "+(i+1)))) : null)));
    });
    if (!L.length) tb.append(el("tr",{},el("td",{colspan:"6",class:"empty",text:"Sin acciones. Se crean desde el detalle de cada auditoría en Registro."})));
  };
  body.append(el("div",{class:"card"}, el("h2",{text:"Acciones correctivas"}), el("p",{class:"lead",text:"Seguimiento con responsable, fecha límite, estado y evidencia de resolución."}),
    el("div",{class:"tablewrap"}, el("table",{}, el("thead",{},el("tr",{}, ...["Punto","Acción","Responsable","Vence","Estado","Evidencia"].map(x=>el("th",{text:x})))), tb))));
  pintar();
}
/* ===================== Descargas: Excel y PDF del registro de auditorías ===================== */
const loaded = {};
function loadScript([src,sri]){ return loaded[src] || (loaded[src] = new Promise((res,rej)=>{ const s=document.createElement("script"); s.src=src; s.integrity=sri; s.crossOrigin="anonymous"; s.referrerPolicy="no-referrer"; s.onload=res; s.onerror=()=>{delete loaded[src]; rej(new Error("load"));}; document.head.append(s); })); }
async function loadLibs(k){ for (const u of LIBS[k]) await loadScript(u); }
function guardar(filename, blob){
  const url=URL.createObjectURL(blob), a=document.createElement("a");
  a.href=url; a.download=filename; a.rel="noopener"; document.body.append(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(url), 60000); toast("⬇️ Descargando "+filename);
}
function rangoTxt(){ const d=$("rf-desde").value, h=$("rf-hasta").value, r=$("rf-res").value;
  return [d||h ? `Período: ${d?fmtF(d):"inicio"} al ${h?fmtF(h):"hoy"}` : "Período: todo", r?`Resultado: ${r}`:""].filter(Boolean).join(" · "); }
const HEXR = {Excelente:"FFDCFCE7",Advertencia:"FFFEF3C7",Reclamo:"FFFEE2E2"}, HEXRT = {Excelente:"FF15803D",Advertencia:"FFB45309",Reclamo:"FFC81E1E"};
const HEXS = {1:["FFFEE4E2","FFD92D20"],2:["FFFFE8D9","FFE8590C"],3:["FFFEF3C7","FFA16207"],4:["FFDCFCE7","FF16A34A"],5:["FFC9F2D9","FF0E7A3E"]};
const fill = argb => ({type:"pattern",pattern:"solid",fgColor:{argb}});
const toDate = s => { const [y,m,d]=(s||"").split("-").map(Number); return y?new Date(Date.UTC(y,m-1,d)):s; };
async function buildXLSX(list){
  const wb = new ExcelJS.Workbook(); wb.creator="Hey Blackk"; wb.created=new Date();
  const ws = wb.addWorksheet("Registro", {views:[{state:"frozen", ySplit:6}], pageSetup:{orientation:"landscape", fitToPage:true, fitToWidth:1, fitToHeight:0}});
  const logoId = wb.addImage({base64:LOGO, extension:"png"});
  ws.addImage(logoId, {tl:{col:0.15,row:0.2}, ext:{width:260,height:34}});
  ws.getRow(1).height=32;
  ws.getCell("A3").value="Registro de auditorías · Sucursal Palermo"; ws.getCell("A3").font={bold:true,size:14};
  ws.getCell("A4").value=`${rangoTxt()} · ${list.length} auditorías · generado ${fechaHora()}`; ws.getCell("A4").font={size:10,color:{argb:"FF5F5F68"}};
  const head=["Fecha","Auditor",...PUNTOS_ALL.map(p=>p.l),"Promedio","Resultado","Infracciones","Checklist","Días pedido","Comentario general"];
  const NP=PUNTOS_ALL.length;
  const hr = ws.getRow(6); hr.values=head; hr.height=44;
  hr.eachCell(c=>{ c.font={bold:true,color:{argb:"FFFFFFFF"},size:10}; c.fill=fill("FF111113"); c.alignment={vertical:"middle",horizontal:"center",wrapText:true}; });
  const asc=[...list].reverse();
  asc.forEach((a,i)=>{
    const r = ws.getRow(7+i);
    r.values=[toDate(a.fecha), a.auditor, ...PUNTOS_ALL.map(p=>a.puntajes?.[p.k]??null), a.promedio, a.resultado, a.totalInfracciones??0, a.resultadoChecklist, a.diasPedido, a.comentarioGeneral||""];
    r.getCell(1).numFmt="dd/mm/yyyy";
    PUNTOS_ALL.forEach((p,j)=>{ const v=a.puntajes?.[p.k], c=r.getCell(3+j); c.alignment={horizontal:"center"}; if (HEXS[v]) { c.fill=fill(HEXS[v][0]); c.font={bold:true,color:{argb:HEXS[v][1]}}; } });
    const pc=r.getCell(3+NP); pc.numFmt="0.0"; pc.font={bold:true}; pc.alignment={horizontal:"center"};
    [[4+NP,a.resultado],[6+NP,a.resultadoChecklist]].forEach(([col,res])=>{ const c=r.getCell(col); c.fill=fill(HEXR[res]||"FFECECF0"); c.font={bold:true,color:{argb:HEXRT[res]||"FF5F5F68"}}; c.alignment={horizontal:"center"}; });
    r.getCell(5+NP).alignment={horizontal:"center"};
    const dc=r.getCell(7+NP); dc.alignment={horizontal:"center"}; if (a.pedidoFueraDePlazo) dc.font={bold:true,color:{argb:"FFC81E1E"}};
    r.getCell(8+NP).alignment={wrapText:true,vertical:"top"};
    for (let k=1;k<=head.length;k++) r.getCell(k).border={bottom:{style:"thin",color:{argb:"FFE0E0E6"}}};
  });
  head.forEach((h,i)=>{ ws.getColumn(i+1).width = i===0?12 : i===1?20 : i<2+NP?14 : i===head.length-1?46 : 12; });
  ws.autoFilter = {from:{row:6,column:1}, to:{row:6+asc.length, column:head.length}};

  const wd = wb.addWorksheet("Detalle por punto", {views:[{state:"frozen", ySplit:1}]});
  wd.columns=[{header:"Fecha",key:"f",width:12},{header:"Auditor",key:"a",width:20},{header:"Punto",key:"p",width:36},{header:"Puntaje",key:"s",width:10},{header:"Infracciones",key:"i",width:13},{header:"Comentario",key:"c",width:50},{header:"Promedio auditoría",key:"pr",width:12},{header:"Resultado",key:"r",width:14}];
  wd.getRow(1).eachCell(c=>{ c.font={bold:true,color:{argb:"FFFFFFFF"}}; c.fill=fill("FF111113"); });
  asc.forEach(a=>PUNTOS_ALL.filter(p=>a.puntajes?.[p.k]!=null).forEach(p=>{ const v=a.puntajes?.[p.k];
    const row=wd.addRow({f:toDate(a.fecha),a:a.auditor,p:p.l,s:v,i:a.infracciones?.[p.k]||0,c:a.comentarios?.[p.k]||"",pr:a.promedio,r:a.resultado});
    row.getCell("f").numFmt="dd/mm/yyyy"; row.getCell("pr").numFmt="0.0";
    if (HEXS[v]) { const c=row.getCell("s"); c.fill=fill(HEXS[v][0]); c.font={bold:true,color:{argb:HEXS[v][1]}}; c.alignment={horizontal:"center"}; }
    const rc=row.getCell("r"); if (HEXR[a.resultado]) { rc.fill=fill(HEXR[a.resultado]); rc.font={bold:true,color:{argb:HEXRT[a.resultado]}}; } }));
  wd.autoFilter={from:"A1",to:"H1"};

  const wr = wb.addWorksheet("Resumen");
  const n=list.length, prom=list.reduce((s,a)=>s+a.promedio,0)/n, tot=list.reduce((s,a)=>s+(a.totalInfracciones||0),0);
  const cnt=r=>list.filter(a=>a.resultado===r).length;
  wr.getColumn(1).width=42; wr.getColumn(2).width=14; wr.getColumn(3).width=14;
  wr.addRow(["Indicadores · Sucursal Palermo"]).font={bold:true,size:14}; wr.addRow([rangoTxt()]).font={size:10,color:{argb:"FF5F5F68"}}; wr.addRow([]);
  [["Auditorías",n],["Puntaje promedio",Math.round(prom*10)/10],["Total infracciones",tot],["Infracciones por visita",Math.round(tot/n*10)/10]].forEach(r=>{ const row=wr.addRow(r); row.getCell(1).font={bold:true}; });
  ["Excelente","Advertencia","Reclamo"].forEach(k=>{ const row=wr.addRow([k,cnt(k),cnt(k)/n]); row.getCell(3).numFmt="0%"; row.getCell(1).fill=fill(HEXR[k]); row.getCell(1).font={bold:true,color:{argb:HEXRT[k]}}; });
  wr.addRow([]); const h2=wr.addRow(["Promedio por punto","Promedio","Infracciones"]); h2.eachCell(c=>{c.font={bold:true,color:{argb:"FFFFFFFF"}}; c.fill=fill("FF111113");});
  PUNTOS_ALL.forEach(p=>{ const v=list.map(a=>a.puntajes?.[p.k]).filter(Boolean); const av=v.length?v.reduce((s,x)=>s+x,0)/v.length:null;
    const row=wr.addRow([p.l, av==null?null:Math.round(av*10)/10, list.reduce((s,a)=>s+(a.infracciones?.[p.k]||0),0)]);
    const k=av==null?null:Math.max(1,Math.min(5,Math.round(av))); if (k){ const c=row.getCell(2); c.fill=fill(HEXS[k][0]); c.font={bold:true,color:{argb:HEXS[k][1]}}; } });
  // 3.9 · Control de 10 artículos al azar: cada auditoría con sus artículos y resultados (historial completo, solo en la descarga)
  const conStk = asc.filter(a=>a.stock10);
  if (conStk.length){
    const ws2 = wb.addWorksheet("Control de stock", {views:[{state:"frozen", ySplit:1}]});
    ws2.columns=[{header:"Fecha",key:"f",width:12},{header:"Auditor",key:"a",width:20},{header:"Código",key:"c",width:18},{header:"Descripción",key:"d",width:38},{header:"Talle",key:"t",width:8},{header:"Color",key:"co",width:18},
      {header:"Stock sistema",key:"s",width:13},{header:"Contado",key:"n",width:10},{header:"Diferencia",key:"df",width:11},{header:"Estado",key:"e",width:12},{header:"Exactitud de la auditoría",key:"x",width:14}];
    ws2.getRow(1).eachCell(c=>{ c.font={bold:true,color:{argb:"FFFFFFFF"}}; c.fill=fill("FF111113"); c.alignment={wrapText:true,vertical:"middle"}; });
    conStk.forEach(a=>a.stock10.items.forEach(it=>{ const row=ws2.addRow({f:toDate(a.fecha),a:a.auditor,c:it.codigo,d:it.descripcion,t:it.talle,co:it.color,s:it.sistema,n:it.contado,df:it.diferencia,e:it.estado==="ok"?"Coincide":it.estado==="faltante"?"Faltante":"Sobrante",x:a.stock10.exactitud/100});
      row.getCell("f").numFmt="dd/mm/yyyy"; row.getCell("x").numFmt="0%"; if (it.diferencia){ row.getCell("df").font={bold:true,color:{argb:"FFC81E1E"}}; row.getCell("e").font={bold:true,color:{argb:"FFC81E1E"}}; } }));
    ws2.autoFilter={from:"A1",to:"K1"};
  }
  return await wb.xlsx.writeBuffer();
}
function buildPDF(list){
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({orientation:"landscape", unit:"mm", format:"a4"});
  const W = doc.internal.pageSize.getWidth(), H = doc.internal.pageSize.getHeight();
  doc.addImage(LOGO, "PNG", 14, 10, 62, 8.2);
  doc.setFont("helvetica","bold"); doc.setFontSize(13); doc.setTextColor(20,20,22); doc.text("Registro de auditorías · Sucursal Palermo", 14, 27);
  doc.setFont("helvetica","normal"); doc.setFontSize(9); doc.setTextColor(95,95,104);
  doc.text(`${rangoTxt()} · ${list.length} auditorías · generado ${fechaHora()}`, 14, 32);
  const n=list.length, prom=list.reduce((s,a)=>s+a.promedio,0)/n, tot=list.reduce((s,a)=>s+(a.totalInfracciones||0),0);
  const cnt=r=>list.filter(a=>a.resultado===r).length;
  const RGB={Excelente:[[220,252,231],[21,128,61]],Advertencia:[[254,243,199],[180,83,9]],Reclamo:[[254,226,226],[200,30,30]]};
  const boxes=[["Puntaje promedio",fmt1(prom)+" / 5",resAud(prom)],["Excelente",String(cnt("Excelente")),"Excelente"],["Advertencia",String(cnt("Advertencia")),"Advertencia"],["Reclamo",String(cnt("Reclamo")),"Reclamo"],["Infracciones",String(tot),null]];
  const bw=(W-28-4*4)/5;
  boxes.forEach(([k,v,r],i)=>{ const x=14+i*(bw+4), col=RGB[r]||[[236,236,240],[20,20,22]];
    doc.setFillColor(...col[0]); doc.roundedRect(x,36,bw,16,2,2,"F");
    doc.setTextColor(...col[1]); doc.setFontSize(8); doc.setFont("helvetica","bold"); doc.text(k.toUpperCase(), x+3, 41);
    doc.setFontSize(13); doc.text(v, x+3, 48.5); });
  const SRGB={1:[[254,228,226],[217,45,32]],2:[[255,232,217],[232,89,12]],3:[[254,243,199],[161,98,7]],4:[[220,252,231],[22,163,74]],5:[[201,242,217],[14,122,62]]};
  const cortos=["Etiqueta","Estant.","Pedidos","Aviso","Limpieza","Depósito","Otros","Perchero","Stock"];
  doc.autoTable({
    startY:57, theme:"grid", margin:{left:14,right:14,bottom:14},
    head:[["Fecha","Auditor",...cortos,"Prom.","Resultado","Infr.","Checklist","Días ped.","Comentario"]],
    body:[...list].reverse().map(a=>[fmtF(a.fecha),a.auditor,...PUNTOS_ALL.map(p=>a.puntajes?.[p.k]??"–"),fmt1(a.promedio),a.resultado,a.totalInfracciones??0,a.resultadoChecklist,a.diasPedido??"–",a.comentarioGeneral||""]),
    styles:{font:"helvetica",fontSize:8,cellPadding:1.8,lineColor:[224,224,230],lineWidth:0.2,textColor:[20,20,22],valign:"middle"},
    headStyles:{fillColor:[17,17,19],textColor:255,fontStyle:"bold",halign:"center"},
    columnStyles:{0:{cellWidth:18},1:{cellWidth:26},11:{halign:"center",fontStyle:"bold"},12:{halign:"center",cellWidth:22},13:{halign:"center"},14:{halign:"center",cellWidth:22},15:{halign:"center"}},
    didParseCell:d=>{ if (d.section!=="body") return; const c=d.column.index, v=d.cell.raw;
      if (c>=2 && c<=10){ d.cell.styles.halign="center"; if (SRGB[v]){ d.cell.styles.fillColor=SRGB[v][0]; d.cell.styles.textColor=SRGB[v][1]; d.cell.styles.fontStyle="bold"; } }
      if ((c===12||c===14) && RGB[v]){ d.cell.styles.fillColor=RGB[v][0]; d.cell.styles.textColor=RGB[v][1]; d.cell.styles.fontStyle="bold"; } },
    didDrawPage:()=>{ doc.setFontSize(8); doc.setFont("helvetica","normal"); doc.setTextColor(130); doc.text(`Hey Blackk · Auditoría Palermo · página ${doc.internal.getNumberOfPages()}`, 14, H-7); }
  });
  // 3.9 · Control de 10 artículos al azar: resumen por auditoría (el detalle artículo por artículo está en el Excel)
  const conStk = [...list].reverse().filter(a=>a.stock10);
  if (conStk.length) doc.autoTable({ startY: doc.lastAutoTable.finalY + 8, theme:"grid", margin:{left:14,right:14,bottom:14},
    head:[["Fecha","Auditor","Coinciden","Exactitud","Faltantes (u)","Sobrantes (u)","Diferencias"]],
    body:conStk.map(a=>[fmtF(a.fecha),a.auditor,`${a.stock10.coinciden} de ${a.stock10.total}`,a.stock10.exactitud+" %",a.stock10.faltantes||0,a.stock10.sobrantes||0,
      a.stock10.items.filter(i=>i.diferencia).map(i=>`${i.codigo} (${i.diferencia>0?"+":""}${i.diferencia})`).join(", ")||"Sin diferencias"]),
    styles:{font:"helvetica",fontSize:8,cellPadding:1.8,lineColor:[224,224,230],lineWidth:0.2,textColor:[20,20,22]}, headStyles:{fillColor:[17,17,19],textColor:255,fontStyle:"bold"} });
  return doc.output("blob");
}

async function exportXLSX(){
  const list = filtReg(); if (!list.length) return toast("No hay auditorías para descargar con estos filtros.");
  const st=$("exp-status"); st.textContent="Preparando Excel…";
  try{ await loadLibs("xlsx"); const buf=await buildXLSX(list); st.textContent="";
    guardar(`HeyBlackk_Auditorias_Palermo_${hoy()}.xlsx`, new Blob([buf],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"})); }
  catch(e){ st.textContent=""; toast("No se pudo generar el Excel. Revisá la conexión y probá de nuevo."); }
}
async function exportPDF(){
  const list = filtReg(); if (!list.length) return toast("No hay auditorías para descargar con estos filtros.");
  const st=$("exp-status"); st.textContent="Preparando PDF…";
  try{ await loadLibs("pdf"); const blob=buildPDF(list); st.textContent=""; guardar(`HeyBlackk_Auditorias_Palermo_${hoy()}.pdf`, blob); }
  catch(e){ st.textContent=""; toast("No se pudo generar el PDF. Revisá la conexión y probá de nuevo."); }
}
/* ===================== Indicadores de auditoría (conservados de la versión anterior) ===================== */
async function copiar(t, ok="Copiado"){ try{ await navigator.clipboard.writeText(t); toast("📋 "+ok); }catch(e){
  const ta=el("textarea",{style:"position:fixed;opacity:0"}); ta.value=t; document.body.append(ta); ta.select(); try{ document.execCommand("copy"); toast("📋 "+ok); }catch(x){ toast("No se pudo copiar: seleccioná el texto a mano."); } ta.remove(); } }

/* ---------- KPI ---------- */
function filtKPI(){
  const d=parseInt($("kf-per").value);
  const lim = d ? diasAtras(d) : "";
  return S.lista.filter(a=>!lim||a.fecha>=lim);
}
function kpi(k,v,s,c){ return el("div",{class:"kpi "+(c||"")}, el("span",{class:"k",text:k}), el("span",{class:"v",style:c?`color:var(--${c})`:null,text:v}), s?el("span",{class:"s",text:s}):null); }
function renderKPI(){
  const body=$("kpi-body"); body.textContent="";
  const L = filtKPI(), n=L.length, P=S.params;
  $("kpi-lead").textContent = n ? `${n} auditoría${n===1?"":"s"} en el período · datos al momento de desbloquear` : "";
  if (!n) return;   // 3.5: sin auditorías en el período no se muestra nada
  const asc=[...L].sort((a,b)=>(a.fecha+a.creado).localeCompare(b.fecha+b.creado));
  const ult=asc[n-1], ant=asc[n-2];
  const prom = L.reduce((s,a)=>s+(a.promedio||0),0)/n;
  const dist={Excelente:0,Advertencia:0,Reclamo:0}; L.forEach(a=>dist[a.resultado]=(dist[a.resultado]||0)+1);
  const totInf = L.reduce((s,a)=>s+(a.totalInfracciones||0),0);
  const lim30=diasAtras(30);
  const inf30 = S.lista.filter(a=>a.fecha>=lim30).reduce((s,a)=>s+(a.totalInfracciones||0),0);
  const conDias=L.filter(a=>a.diasPedido!=null), maxDias = conDias.length?Math.max(...conDias.map(a=>a.diasPedido)):null;
  const fuera = L.filter(a=>a.diasPedido!=null && a.diasPedido>P.diasMax).length;
  const tend = !ant ? null : ult.promedio>ant.promedio ? "Mejora" : ult.promedio<ant.promedio ? "Empeora" : "Igual";
  const rp=resAud(prom);
  body.append(el("div",{class:"kpis"},
    kpi("⭐ Puntaje promedio", fmt1(prom), "de 5 · "+REMO[rp]+" "+rp, cls(rp)),
    kpi("✅ Auditorías", n, `${pct(dist.Excelente/n)} excelentes`),
    kpi("📅 Última auditoría", fmt1(ult.promedio), `${fmtF(ult.fecha)} · ${ult.resultado}`, cls(ult.resultado)),
    tend ? kpi("📈 Tendencia", tend==="Mejora"?"↑ Mejora":tend==="Empeora"?"↓ Empeora":"= Igual", `vs ${fmt1(ant.promedio)} el ${fmtF(ant.fecha)}`, tend==="Mejora"?"ok":tend==="Empeora"?"bad":null) : null,
    kpi("🔢 Infracciones", totInf, `${fmt1(totInf/n)} por visita · ${inf30} en 30 días`, totInf?"warn":"ok"),
    kpi("⏳ Pedido más viejo", maxDias==null?"–":maxDias+" días", fuera?`${fuera} visita${fuera===1?"":"s"} fuera de plazo (>${P.diasMax} d)`:`Límite ${P.diasMax} días`, fuera?"bad":(maxDias!=null?"ok":null))));

  const avgP = PUNTOS_ALL.filter(p=>!PUNTOS_EXTRA.includes(p) || L.some(a=>a.puntajes?.[p.k])).map(p=>{ const v=L.map(a=>a.puntajes?.[p.k]).filter(Boolean); return {p, v: v.length? v.reduce((s,x)=>s+x,0)/v.length : null}; });
  const weakest = avgP.filter(x=>x.v!=null).sort((a,b)=>a.v-b.v)[0];
  const bars = el("div",{class:"bars"});
  avgP.forEach(({p,v})=>{ const k=v==null?3:Math.max(1,Math.min(5,Math.round(v)));
    bars.append(el("div",{class:"bar"}, el("span",{text:p.e+" "+p.l}),
      el("div",{class:"track"+(weakest&&weakest.p.k===p.k?" weak":""),title:fmt1(v)}, el("i",{style:`width:${(v||0)/5*100}%;background:var(--s${k})`})),
      el("span",{class:"v",text:fmt1(v)}))); });

  const cat = PUNTOS_ALL.filter(p=>!PUNTOS_EXTRA.includes(p) || L.some(a=>a.puntajes?.[p.k])).map(p=>{ const tot=L.reduce((s,a)=>s+(a.infracciones?.[p.k]||0),0); const vis=L.filter(a=>(a.infracciones?.[p.k]||0)>0).length; return {p,tot,vis}; }).sort((a,b)=>b.tot-a.tot);
  let acum=0; const tbl=el("tbody");
  cat.forEach(c=>{ acum+=c.tot; tbl.append(el("tr",{}, el("td",{text:c.p.e+" "+c.p.inf}), el("td",{class:"n",text:c.tot}), el("td",{class:"n",text:totInf?pct(c.tot/totInf):"–"}),
    el("td",{class:"n",text:totInf?pct(acum/totInf):"–"}), el("td",{class:"n",text:fmt1(c.tot/n)}), el("td",{class:"n",text:pct(c.vis/n)}))); });

  body.append(el("div",{class:"split"},
    el("div",{class:"card"}, el("h3",{text:"⭐ Promedio por punto"}), bars,
      weakest? el("p",{class:"lead",style:"margin:12px 0 0",text:`🎯 Punto más débil: ${weakest.p.l} (${fmt1(weakest.v)}).`}):null),
    el("div",{class:"card"}, el("h3",{text:"🚦 Resultado de las auditorías"}), distBar(dist,n),
      el("h3",{style:"margin-top:18px",text:"📈 Evolución del puntaje"}), chart(asc))));

  body.append(el("div",{class:"card"}, el("h3",{text:"🔢 Infracciones por categoría · Pareto"}),
    el("div",{class:"tablewrap"}, el("table",{}, el("thead",{},el("tr",{}, el("th",{text:"Categoría"}),el("th",{class:"n",text:"Total"}),el("th",{class:"n",text:"% total"}),el("th",{class:"n",text:"% acum."}),el("th",{class:"n",text:"Prom./visita"}),el("th",{class:"n",text:"Recurrencia"}))), tbl)),
    el("p",{class:"lead",style:"margin:10px 0 0",text: totInf? `Problema más frecuente: ${cat[0].p.inf} (${cat[0].tot}).` : "✅ Ninguna infracción en el período."})));

  const acc=el("ul",{class:"action"});
  const top = cat.filter(c=>c.tot>0); let cum=0; const pareto=[]; for (const c of top){ pareto.push(c); cum+=c.tot; if (cum/totInf>=0.8) break; }
  const li=(e,t)=>acc.append(el("li",{},el("span",{text:e}),el("span",{text:t})));
  if (pareto.length) li("🎯",`Atacá primero ${pareto.map(c=>c.p.inf.toLowerCase()).join(" y ")}: explican el ${pct(cum/totInf)} de las infracciones. Corregir eso mueve el resultado más que cualquier otra cosa.`);
  if (weakest && weakest.v<P.promExc) li("📌",`Subí ${weakest.p.l.toLowerCase()} de ${fmt1(weakest.v)} a ${fmt1(P.promExc)}: definí un responsable en el local y revisalo en la próxima visita.`);
  if (fuera) li("📦",`${fuera} visita${fuera===1?"":"s"} con pedidos de más de ${P.diasMax} días: cada pedido viejo es plata inmovilizada y un cliente esperando. Pedí aviso diario de pendientes.`);
  if (tend==="Empeora") li("📉",`La última auditoría bajó respecto de la anterior (${fmt1(ant.promedio)} → ${fmt1(ult.promedio)}). Conviene una visita de seguimiento antes de 7 días.`);
  if (!acc.children.length) li("👏","El local está dentro de los parámetros. Mantené la frecuencia de auditoría y reconocé al equipo.");
  body.append(el("div",{class:"card"},el("h3",{text:"✅ Qué hacer ahora"}),acc));
}
function distBar(d,n){
  const wrap=el("div",{style:"display:grid;gap:10px"});
  const bar=el("div",{style:"display:flex;height:16px;border-radius:5px;overflow:hidden;background:var(--chip)"});
  [["Excelente","ok"],["Advertencia","warn"],["Reclamo","bad"]].forEach(([k,c])=>{ if(d[k]) bar.append(el("i",{style:`width:${d[k]/n*100}%;background:var(--${c})`,title:k})); });
  wrap.append(bar, el("div",{class:"row"}, ...[["Excelente","ok"],["Advertencia","warn"],["Reclamo","bad"]].map(([k,c])=>el("span",{class:"pill "+c,text:`${REMO[k]} ${k} ${d[k]||0} · ${pct((d[k]||0)/n)}`}))));
  return wrap;
}
function chart(asc){
  const NS="http://www.w3.org/2000/svg", W=560,H=200,pl=30,pr=12,pt=10,pb=26;
  const s=document.createElementNS(NS,"svg"); s.setAttribute("viewBox",`0 0 ${W} ${H}`); s.setAttribute("role","img"); s.setAttribute("aria-label","Evolución del puntaje promedio por auditoría");
  const mk=(t,a)=>{const e=document.createElementNS(NS,t); for(const k in a) e.setAttribute(k,a[k]); s.append(e); return e;};
  const y=v=>pt+(5-v)/4*(H-pt-pb), pts=asc.slice(-30), x=i=>pts.length===1?(pl+W-pr)/2:pl+i*(W-pl-pr)/(pts.length-1);
  mk("rect",{x:pl,y:y(5),width:W-pl-pr,height:y(S.params.promExc)-y(5),fill:"var(--ok-bg)"});
  mk("rect",{x:pl,y:y(S.params.promExc),width:W-pl-pr,height:y(S.params.promAdv)-y(S.params.promExc),fill:"var(--warn-bg)"});
  mk("rect",{x:pl,y:y(S.params.promAdv),width:W-pl-pr,height:y(1)-y(S.params.promAdv),fill:"var(--bad-bg)"});
  [1,2,3,4,5].forEach(v=>{ mk("line",{x1:pl,x2:W-pr,y1:y(v),y2:y(v),stroke:"var(--line)","stroke-width":1}); mk("text",{x:pl-8,y:y(v)+4,"text-anchor":"end"}).textContent=v; });
  if (pts.length>1) mk("polyline",{points:pts.map((a,i)=>x(i)+","+y(a.promedio)).join(" "),fill:"none",stroke:"var(--ink)","stroke-width":2.2,"stroke-linejoin":"round"});
  pts.forEach((a,i)=>{ const last=i===pts.length-1; const col=`var(--${cls(a.resultado)||"pend"})`; const c=mk("circle",{cx:x(i),cy:y(a.promedio),r:last?6:4,fill:col,stroke:"var(--surface)","stroke-width":2}); const t=document.createElementNS(NS,"title"); t.textContent=`${fmtF(a.fecha)} · ${fmt1(a.promedio)} · ${a.resultado}`; c.append(t); });
  const lab=(i,anchor)=>{ mk("text",{x:x(i),y:H-8,"text-anchor":anchor}).textContent=fmtF(pts[i].fecha).slice(0,5); };
  lab(0, pts.length===1?"middle":"start"); if (pts.length>1) lab(pts.length-1,"end");
  return el("div",{class:"chart"},s);
}



/* ===================== KPIs comerciales e inteligencia de negocio ===================== */
const NS = "http://www.w3.org/2000/svg";
function svgEl(t,a,txt){ const e=document.createElementNS(NS,t); for (const k in a) e.setAttribute(k,a[k]); if (txt!=null) e.textContent=txt; return e; }
/** Barras verticales simples. datos: [{label, v, color?, title}] */
function barras(datos, {alto=200, fmt=moneyK, linea=null, etiqueta="Gráfico de barras"}={}){
  const W=Math.max(560, datos.length*56), H=alto, pl=8, pr=8, pt=18, pb=28, max=Math.max(1,...datos.map(d=>d.v||0), linea||0);
  const s=svgEl("svg",{viewBox:`0 0 ${W} ${H}`,role:"img","aria-label":etiqueta+": "+datos.map(d=>`${d.label} ${fmt(d.v)}`).join(", ")}); const bw=(W-pl-pr)/datos.length;
  datos.forEach((d,i)=>{ const h=(d.v||0)/max*(H-pt-pb), x=pl+i*bw+bw*0.15, y=H-pb-h;
    const r=svgEl("rect",{x,y,width:bw*0.7,height:Math.max(0,h),rx:4,fill:d.color||"var(--kc)"}); r.append(svgEl("title",{},d.title||`${d.label}: ${fmt(d.v)}`)); s.append(r);
    if (d.v) s.append(svgEl("text",{x:x+bw*0.35,y:y-4,"text-anchor":"middle",class:"cv"},fmt(d.v)));
    s.append(svgEl("text",{x:x+bw*0.35,y:H-10,"text-anchor":"middle"},d.label)); });
  if (linea){ const y=H-pb-linea/max*(H-pt-pb); s.append(svgEl("line",{x1:pl,x2:W-pr,y1:y,y2:y,stroke:"var(--bad)","stroke-dasharray":"5 4","stroke-width":1.5})); }
  return el("div",{class:"chart hscroll"},s);
}
function info(def, act){
  if (!def) return null;
  const d = el("details",{class:"kinfo"}, el("summary",{"aria-label":"Cómo se calcula",text:"ℹ️"}),
    el("div",{}, el("b",{text:def.nombre}), el("p",{text:def.definicion}), el("p",{class:"mono",text:"Fórmula: "+def.formula}), el("p",{text:"Fuente: "+def.fuente}), act?el("p",{text:"Actualizado: "+fechaHora(act)}):null));
  return d;
}
function kpiC(k,v,s,c,def,act,onclick){ return el("div",{class:"kpi "+(c||""),onclick:onclick||null,style:onclick?"cursor:pointer":null}, el("span",{class:"k"},k, info(def,act)), el("span",{class:"v",style:c?`color:var(--${c})`:null,text:v}), s?el("span",{class:"s",text:s}):null); }

async function vKPI(main){
  const body = el("div",{class:"stack"}); main.append(body);
  body.append(el("div",{class:"card empty"}, el("span",{class:"spin"})," Leyendo cierres y calculando…"));
  let K; try{ K = await apiS("getKPIs"); }catch(e){ body.textContent=""; return body.append(el("div",{class:"card notice bad",text:msgErr(e)})); }
  body.textContent="";
  const C = K.comercial, def = id => (C.definiciones||[]).find(d=>d.id===id), act = C.actualizado;
  body.append(el("div",{class:"card row"}, el("span",{text:"Fuente: "+C.fuente}), el("span",{class:"spacer"}),
    act ? el("span",{class:"hint",text:"Última lectura de la planilla: "+fechaHora(act)}) : null,
    tiene("cierre") ? el("button",{class:"btn sm",type:"button",text:"↻ Sincronizar",onclick:async e=>{ spinBtn(e.target,"Leyendo…"); try{ await apiS("sincronizarCierre"); main.textContent=""; route(); }catch(x){ unspin(e.target); toast(msgErr(x)); } }}) : null));
  // ----- 3.3: resumen hablado (arriba del tablero) y feriados
  // 3.9zz28 · Pedido de María: arriba, lo que vende cada punto de venta (Contabilium) y el top 10 de productos
  { const cc = cardCanales(K); if (cc) body.append(cc); body.append(cardTop10_28()); }
  // 3.9zz30 · Pedido de María (28/12): Palermo · gráfico de los días flojos y top 10 de la semana
  { const g = cardFlojos30(K.comercial); if (g) body.append(g); const tp = cardTopPal30(K.comercial && K.comercial.topPalermo30); if (tp) body.append(tp); }
  body.append(barraAudio(K.audio));
  { const cx = cardContexto(K.contexto); if (cx) body.append(cx); }   // 3.7: dólar y noticias que pueden impactar
  // 3.9 · Ventas de todos los canales (Contabilium), grandes cuentas (Control ingreso) y experiencia en Google
  { const recargar = ()=>{ main.textContent=""; route(); };
    const cq = cardQuienVendio(K); if (cq) body.append(cq);   // 3.9za
    const cpg = cardPlanPagos39(); if (cpg) body.append(cpg);   // 3.9ze
    const cg = cardGrandes(K); if (cg) body.append(cg);
    body.append(cardGoogle(K, recargar)); }
  const fb = bannerFeriados(K.feriados, {confirmar: tiene("cierre"), alConfirmar: ()=>{ main.textContent=""; route(); }});
  if (!fb.hidden) body.append(fb);
  // 3.5 · Regla: solo se muestra lo que tiene datos (sin avisos de "no hay datos"). Orden: comercial → auditoría → RRHH.
  const fe = cardFechasEspeciales(C.fechasEspeciales);
  if (C.sinDatos){ if (fe) body.append(fe); body.append(...cardsControlResumen(K)); const rr = cardRRHHResumen(K.rrhh); if (rr) body.append(rr); return; }

  // ----- Panel ejecutivo
  const ej = el("div",{class:"card exec"}, el("h2",{text:"🧭 Qué está pasando y qué decisiones tomar"}));
  (C.resumen||[]).filter(r=>r && r.respuesta).forEach(r=>ej.append(el("div",{class:"qa"}, el("b",{text:r.pregunta}), el("span",{text:r.respuesta}))));
  if (ej.children.length>1) body.append(ej);
  // ----- 3.3: ¿mes bajo? y acciones comerciales para Palermo · 3.5: días flojos y fechas especiales
  const acc = cardAccionesComerciales(C); if (acc) body.append(acc);
  // 3.9zz30 · la tabla de días flojos se reemplazó por el gráfico de arriba
  if (fe) body.append(fe);
  if ((C.recomendaciones||[]).length){
    const rc = el("div",{class:"recs"});
    C.recomendaciones.forEach((r,i)=>rc.append(el("details",{class:"rec p"+r.prioridad,open:i<2},
      el("summary",{}, el("span",{class:"pill "+(r.prioridad===1?"bad":r.prioridad===2?"warn":""),text:"Prioridad "+r.prioridad}), " ", el("b",{text:r.titulo})),
      el("dl",{}, el("dt",{text:"1. Qué está pasando"}), el("dd",{text:r.diagnostico}), el("dt",{text:"2. Datos que lo respaldan"}), el("dd",{text:r.datos}),
        el("dt",{text:"3. Causa posible (hechos vs. hipótesis)"}), el("dd",{text:r.causa}), el("dt",{text:"4. Acción recomendada"}), el("dd",{text:r.accion}),
        el("dt",{text:"5. Cómo medir si funcionó"}), el("dd",{text:r.medicion})))));
    body.append(el("div",{class:"card"}, el("h3",{text:"Recomendaciones"}), rc));
  }

  // ----- Tarjetas principales
  const meses = C.meses||[], conDatos = meses.filter(m=>m.dias>0), ref = conDatos[conDatos.length-1], prev = ref && ref.vsAnterior;
  const actual = meses.find(m=>m.enCurso);
  const P = C.proyeccion;
  const anio = (C.anios||[]).slice(-1)[0];
  const ultSem = (C.semanas||[]).slice(-1)[0];
  const ultDia = (C.ultimos||[]).slice(-1)[0];
  const vCls = n => n==null ? null : n>=0 ? "ok" : n<=-15 ? "bad" : "warn";
  body.append(el("div",{class:"kpis"},
    ultDia ? kpiC("💵 Último cierre", moneyK(ultDia.total), fmtF(ultDia.fecha), null, def("venta_dia"), act) : null,
    ultSem ? kpiC("📅 Última semana con ventas", moneyK(ultSem.total), `Semana del ${fmtF(ultSem.semana)} · ${ultSem.dias} días${ultSem.deltaPct!=null?" · "+sign(ultSem.deltaPct)+" vs. anterior":""}`, vCls(ultSem.deltaPct), def("venta_semana"), act) : null,
    ref ? kpiC("🗓️ "+cap(ref.nombre), moneyK(ref.total), `${ref.dias} días con cierre${prev?" · total "+sign(prev.deltaTotalPct)+" vs. "+mesNom(prev.mes)+" (ver promedio por día)":""}`, null, def("venta_mes"), act, ()=>detalleMes(ref, C)) : null,
    ref ? kpiC("📊 Promedio por día", moneyK(ref.promDia), (prev?`${sign(prev.deltaPromPct)} vs. ${moneyK(prev.promDia)} en ${mesNom(prev.mes)}`:"") + (ref.diasCerrados&&ref.diasCerrados.length?` · ${ref.diasCerrados.length} día(s) cerrado(s) descontado(s)`:""), vCls(prev&&prev.deltaPromPct), def("prom_dia"), act) : null,
    anio ? kpiC("📆 Año "+anio.anio, moneyK(anio.total), `${anio.dias} días con cierre · desde ${fmtF(anio.desde)}`, null, def("venta_anio"), act) : null,
    P && !P.bloqueada ? kpiC("🔮 Proyección "+(actual?actual.nombre:""), moneyK(P.medio), `Estimación: ${moneyK(P.minimo)} a ${moneyK(P.maximo)} · incertidumbre ${P.incertidumbre}`, "warn", def("proyeccion"), act) : null,
    P && P.objetivo ? kpiC("🎯 Objetivo del mes", P.avancePct!=null?P.avancePct+"%":"–", `Objetivo ${moneyK(P.objetivo)}${P.necesarioPorDia?" · faltan "+moneyK(P.necesarioPorDia)+" por día":""}`, P.avancePct>=100?"ok":"warn", def("objetivo"), act) : null));
  if (P && !P.bloqueada) body.append(el("div",{class:"card"}, el("h3",{text:"🔮 Supuestos de la proyección (no es venta real)"}), el("ul",{class:"action"}, P.supuestos.map(s=>el("li",{text:s})))));
  if (prev && prev.notaFeriados) body.append(el("div",{class:"notice",text:"📅 "+prev.notaFeriados}));

  // ----- Evolución mensual
  const promTodos = conDatos.length ? conDatos.reduce((a,m)=>a+m.total,0)/conDatos.length : null;
  body.append(el("div",{class:"split"},
    el("div",{class:"card",style:"--kc:#7C3AED"}, el("h3",{},"Facturación mensual ", info(def("venta_mes"),act)),
      barras(conDatos.map(m=>({label:mesNom(m.mes).slice(0,3), v:m.total, title:`${m.nombre}: ${money(m.total)} · ${m.dias} días con cierre`})), {linea: actual&&actual.objetivo||null, etiqueta:"Facturación mensual"}),
      el("p",{class:"hint",text:"Tocá la tarjeta del mes para ver los cierres de cada día."+(actual&&actual.objetivo?" Línea roja: objetivo del mes en curso.":"")})),
    el("div",{class:"card",style:"--kc:#0D9488"}, el("h3",{},"Promedio por día con cierre ", info(def("prom_dia"),act)),
      barras(conDatos.map(m=>({label:mesNom(m.mes).slice(0,3), v:m.promDia, title:`${m.nombre}: ${money(m.promDia)} por día`})), {etiqueta:"Promedio por día con cierre"}),
      el("p",{class:"hint",text:"Compara meses con distinta cantidad de días cargados."}))));

  // ----- Día de la semana y mix
  const ds = C.diaSemana||[];
  const mix = ref && ref.mix;
  body.append(el("div",{class:"split"},
    ds.length ? el("div",{class:"card",style:"--kc:#EA580C"}, el("h3",{},"Rendimiento por día de la semana ", info(def("dia_semana"),act)),
      barras(ds.map(d=>({label:d.nombre.slice(0,3), v:d.promedio, title:`${d.nombre}: ${money(d.promedio)} de promedio · ${d.participacion}% de la facturación · ${d.n} días`})), {etiqueta:"Rendimiento por día de la semana"}),
      el("div",{class:"row"}, ds.map(d=>el("span",{class:"pill",text:`${d.nombre}: ${d.participacion}%`})))) : null,
    mix ? el("div",{class:"card"}, el("h3",{},"Mix de medios de pago · "+(ref?ref.nombre:""), info(def("mix"),act)),
      mixBar(mix, prev && conDatos[conDatos.length-2] && conDatos[conDatos.length-2].mix)) : null));

  // ----- Semanas
  const sem = C.semanas||[];
  if (sem.length) body.append(el("div",{class:"card",style:"--kc:#2563EB"}, el("h3",{},"Facturación semanal (lunes a domingo) ", info(def("venta_semana"),act)),
    barras(sem.map(s=>({label:fmtF(s.semana).slice(0,5), v:s.total, color: s.dias<3?"var(--pend)":null, title:`Semana del ${fmtF(s.semana)}: ${money(s.total)} · ${s.dias} días con cierre`})), {etiqueta:"Facturación semanal"}),
    el("p",{class:"hint",text:"Gris: semanas con menos de 3 días cargados (no comparables)."})));

  // ----- Alertas
  const al = C.alertas||[];
  if (al.length) body.append(el("div",{class:"card"}, el("h3",{text:"🚨 Alertas comerciales y de datos"}),
    el("div",{class:"tablewrap"}, el("table",{}, el("thead",{},el("tr",{}, ...["Alerta","Valor observado","Comparado con","Por qué requiere atención"].map(x=>el("th",{text:x})))),
      el("tbody",{}, al.map(a=>el("tr",{}, el("td",{}, el("span",{class:"pill "+(a.nivel==="alta"?"bad":"warn"),text:a.nivel}), " ", a.titulo), el("td",{text:a.observado}), el("td",{text:a.comparado}), el("td",{text:a.motivo})))))),
    el("p",{class:"hint",text:"Las alertas se calculan solo con datos suficientes (mínimo de días configurable) para evitar avisos por fluctuaciones normales. Umbrales en Configuración."})));

  // ----- Operación
  const I=K.ingresos, A=K.acciones;
  const nAud = K.auditoriasN ?? (K.auditorias||[]).length;
  const ops = [
    I && I.total ? kpiC("🕘 Entradas registradas", I.total, [I.validos?I.validos+" válidas":"", I.revisar?I.revisar+" para revisar":"", I.corregidos?I.corregidos+" corregidas":""].filter(Boolean).join(" · ")) : null,
    I && I.salidas ? kpiC("🏁 Salidas", I.salidas, [I.sinSalida?I.sinSalida+" jornadas sin salida":"", I.minutosPromedio!=null?"promedio "+horas(I.minutosPromedio):""].filter(Boolean).join(" · "), I.sinSalida?"warn":null) : null,
    I && (I.fuera||I.sinUbicacion) ? kpiC("📍 Fuera del radio / sin ubicación", I.fuera+" / "+I.sinUbicacion, "Datos de apoyo para revisión") : null,
    I && I.duplicadosBloqueados ? kpiC("🔁 Duplicados evitados", I.duplicadosBloqueados, "Intentos de fichar dos veces") : null,
    A && (A.abiertas||A.vencidas) ? kpiC("🛠️ Acciones abiertas", A.abiertas, [A.vencidas?A.vencidas+" vencidas":"", A.resueltas?A.resueltas+" resueltas":""].filter(Boolean).join(" · "), A.vencidas?"bad":null) : null,
    nAud ? kpiC("📋 Auditorías", nAud, "en el período") : null].filter(Boolean);
  if (ops.length) body.append(el("div",{class:"card"}, el("h3",{text:"⚙️ Indicadores operativos"}), el("div",{class:"kpis"}, ...ops)));
  // ----- 3.5 · Panorama RRHH (solo jefes): las alertas más importantes, al final del resumen
  body.append(...cardsControlResumen(K));   // 3.6: solo las secciones que el jefe tiene habilitadas (el servidor no manda las otras)
  const rr = cardRRHHResumen(K.rrhh); if (rr) body.append(rr);
  // ----- Definiciones
  body.append(el("details",{class:"card"}, el("summary",{text:"📖 Definiciones, fórmulas y fuente de cada KPI"}),
    el("div",{class:"tablewrap"}, el("table",{}, el("thead",{},el("tr",{}, ...["KPI","Definición","Fórmula"].map(x=>el("th",{text:x})))),
      el("tbody",{}, (C.definiciones||[]).map(d=>el("tr",{}, el("td",{text:d.nombre}), el("td",{text:d.definicion}), el("td",{class:"mono",text:d.formula}))))))));
}
const MESN = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
const mesNom = m => MESN[Number(String(m).slice(5,7))-1]+" "+String(m).slice(0,4);
const cap = s => s ? s[0].toUpperCase()+s.slice(1) : s;
function mixBar(m, ant){
  const C = [["tarjetas","Tarjetas","#2563EB"],["transferencia","Transferencia","#0D9488"],["efectivo","Efectivo","#CA8A04"]];
  return el("div",{class:"grid"},
    el("div",{class:"mixbar"}, C.map(([k,t,c])=>m[k]?el("i",{style:`width:${m[k]}%;background:${c}`,title:`${t}: ${m[k]}%`}):null)),
    el("div",{class:"row"}, C.map(([k,t,c])=>{ const d = ant && ant[k]!=null && m[k]!=null ? Math.round((m[k]-ant[k])*10)/10 : null;
      return el("span",{class:"pill",style:`background:color-mix(in srgb,${c} 14%,var(--surface));color:color-mix(in srgb,${c} 55%,var(--ink))`,text:`${t} ${String(m[k]??"–").replace(".",",")}%${d!=null?" ("+(d>=0?"+":"")+String(d).replace(".",",")+" pp)":""}`}); })));
}
async function detalleMes(m){
  let r; try{ r = await apiS("getCierre", m.mes+"-01", m.mes+"-31"); }catch(e){ return toast(msgErr(e)); }
  const tb = el("tbody"); r.cierres.forEach(c=>tb.append(el("tr",{class:c.total===0?"encero":null}, el("td",{class:"mono"}, fmtF(c.fecha), c.feriado?el("span",{class:"pill",title:c.feriado,text:"🎉 feriado"}):null, c.noHabitual?el("span",{class:"pill warn",text:"venta en día no habitual"}):null, c.total===0?el("span",{class:"pill",text:"sin ventas"}):null),
    el("td",{class:"n",text:money(c.tarjetas)}), el("td",{class:"n",text:money(c.transferencia)}), el("td",{class:"n",text:money(c.efectivo)}), el("td",{class:"n"},el("b",{text:money(c.total)})))));
  const cerr = (m.diasCerrados||[]).map(x=>`${fmtF(x.fecha)} (${x.motivo})`).join(", ");
  const mm = modal(el("div",{class:"grid"}, el("h2",{text:"Cierres de "+m.nombre}), el("p",{class:"lead",text:`${m.dias} días con cierre · ${m.diasOperativos} días de apertura efectivos · ${m.diasSinCierre.length} sin cierre${m.diasSinCierre.length?": "+m.diasSinCierre.map(fmtF).join(", "):""}${cerr?" · cerrados: "+cerr:""}${(m.feriadosSinConfirmar||[]).length?" · feriados a confirmar: "+m.feriadosSinConfirmar.map(x=>fmtF(x.fecha)).join(", "):""}`}),
    el("div",{class:"tablewrap"}, el("table",{class:"compact"}, el("thead",{},el("tr",{}, ...["Fecha","Tarjetas","Transferencia","Efectivo","Total"].map((x,i)=>el("th",{class:i?"n":null,text:x})))), tb)),
    el("button",{class:"btn",type:"button",text:"Cerrar",onclick:()=>mm.cerrar()})));
}
/* 3.3 · ¿Mes bajo? → acciones comerciales (qué hacer · por qué · esfuerzo · plazo · cómo medir). Si no es bajo: "Sin alertas: el mes viene en línea". */
function cardAccionesComerciales(C){
  const mb = C.mesBajo, A = C.accionesComerciales||[];
  const card = el("div",{class:"card acciones-com"}, el("h2",{text:"🛍️ Acciones comerciales para Palermo"}));
  if (!mb || mb.esBajo==null) return null;   // 3.5: sin datos suficientes no se muestra
  card.append(el("div",{class:"notice "+(mb.esBajo?"warn":"ok"),text:(mb.esBajo?"📉 ":"✅ ")+mb.mensaje}));
  if (mb.aclaracion) card.append(el("p",{class:"hint",text:mb.aclaracion}));
  const comps = (mb.comparaciones||[]).map(c=>el("span",{class:"pill "+(c.bajo?"bad":"ok"),text:`${sign(c.deltaPromPct)} vs. ${c.contra}${c.deltaProyPct!=null?" · proyección "+sign(c.deltaProyPct):""}`}));
  if (comps.length) card.append(el("div",{class:"row"}, ...comps));
  card.append(el("p",{class:"hint",text:`Criterio: promedio por día de apertura (o su proyección) por debajo del mes anterior o del promedio del año en más del ${mb.umbralPct}% (umbral configurable en Configuración). Contexto: showroom con poco tráfico; el sábado concentra cerca de la mitad de la venta y el miércoles es el día más flojo. Se priorizan acciones que atraen gente antes que bajar precios.`}));
  if (!A.length) return card;
  const ESF = {bajo:"ok",medio:"warn",alto:"bad"};
  const ol = el("div",{class:"recs"});
  A.forEach((a,i)=>ol.append(el("details",{class:"rec p"+a.prioridad,open:i<3},
    el("summary",{}, el("span",{class:"pill "+(a.prioridad===1?"bad":a.prioridad===2?"warn":""),text:"Prioridad "+a.prioridad}), " ", el("b",{text:a.titulo})),
    el("dl",{}, el("dt",{text:"Qué hacer"}), el("dd",{text:a.queHacer}), el("dt",{text:"Por qué (dato de la app)"}), el("dd",{text:a.porQue}),
      el("dt",{text:"Esfuerzo · plazo"}), el("dd",{}, el("span",{class:"pill "+ESF[a.esfuerzo],text:"esfuerzo "+a.esfuerzo}), " ", el("span",{class:"pill",text:a.plazo})),
      el("dt",{text:"Cómo medir si funcionó"}), el("dd",{text:a.medicion})))));
  card.append(ol);
  return card;
}

/* 3.7 · Contexto que puede impactar a Hey Blackk: dólar (compra/venta) y titulares del día con su impacto (fuentes públicas, sin C5N). */
function cardContexto(X){
  if (!X || !X.dolar) return null;   // 3.9zz33 · Pedido de María (28/12): sin noticias, solo el dólar
  const D = X.dolar, $ = n => "$ "+Math.round(n).toLocaleString("es-AR");
  const dol = (k, t) => D && D[k] ? el("div",{class:"hk"}, el("span",{class:"k",text:t}), el("b",{text:`${$(D[k].compra)} / ${$(D[k].venta)}`}), el("span",{class:"hint",text:"compra / venta"})) : null;
  return el("section",{class:"card ctx37"}, el("h3",{text:"💵 Dólar hoy"}),
    D ? el("div",{class:"hkpis"}, dol("oficial","Dólar oficial"), dol("blue","Dólar blue"), dol("mayorista","Mayorista")) : null,
    false ? el("ul",{class:"ctx-lista"}, X.noticias.map(n=>el("li",{},
      el("span",{class:"pill",text:n.titulo}), " ", n.link ? el("a",{href:n.link,target:"_blank",rel:"noopener noreferrer",text:n.titular}) : el("span",{text:n.titular}),
      el("span",{class:"hint",text:` · ${n.fuente||""} · ${fechaHora(n.fecha)}`}), el("div",{class:"hint",text:"Para Hey Blackk: "+n.impacto+"."})))) : null,
    el("p",{class:"hint",text:`Actualizado ${fechaHora(X.ts)}`}));
}
/* ===================== 3.9 · KPIs comerciales por canal, grandes cuentas y experiencia en Google =====================
   Regla: lo que no tiene datos no se muestra. Las listas largas van en Excel/PDF; en pantalla, el resumen. */
const pctTxt39 = v => v==null ? "–" : (v>0?"+":"")+String(v).replace(".",",")+" %";
const pctCls39 = v => v==null ? "" : v>=0 ? "ok" : "bad";
const ICO_CANAL = {Palermo:"🏬", Lima:"🏪", Janette:"🛍️", Web:"🌐", "Grandes cuentas":"🤝"};
function cardCanales(K){
  const X = K && K.canales; if (!X || !X.canales.length) return null;
  const mesN = capi(mesLargo(X.mes).split(" ")[0]), maN = mesLargo(X.mesAnt).split(" ")[0], T = X.total;
  const card = el("div",{class:"card"}, el("h2",{text:"🏬 Lo que vende cada punto de venta"}),
    el("p",{class:"lead",text:`${mesN} hasta hoy, comparado con ${maN} a esta altura y con el mismo período del año pasado.`}));
  // Total de la marca + participación de cada canal
  card.append(el("div",{class:"hkpis"},
    hk("💰 Marca · "+mesN, moneyK(T.mes), T.inicio?"🗓️ el mes recién empieza":(T.vsMesAnt!=null?`${pctTxt39(T.vsMesAnt)} vs ${maN}`:"")),
    T.vsAnioAnt!=null ? hk("📅 vs "+X.anioAnt, pctTxt39(T.vsAnioAnt), `${mesN.toLowerCase()} ${X.anioAnt}, mismo período`, pctCls39(T.vsAnioAnt)) : null,
    hk("🗓️ Acumulado "+X.mes.slice(0,4), moneyK(T.anio), T.vsAnioAntAcum!=null?`${pctTxt39(T.vsAnioAntAcum)} vs ${X.anioAnt}`:""),
    T.hoy ? hk("☀️ Hoy", moneyK(T.hoy), "facturado hasta ahora") : null));
  const part = X.canales.filter(c=>c.partMes>0);
  if (part.length>1){ const bar = el("div",{class:"c100-barra",role:"img","aria-label":"Participación de cada canal: "+part.map(c=>`${c.canal} ${c.partMes} %`).join(", ")});
    const COL = {Palermo:"#2563eb", Lima:"#7c3aed", Janette:"#0891b2", Web:"#db2777", "Grandes cuentas":"#b45309"};
    part.forEach(c=>bar.append(el("i",{style:`width:${c.partMes}%;background:${COL[c.canal]||"#888"}`,title:`${c.canal}: ${c.partMes} %`})));
    card.append(el("h3",{text:"¿Cuánto aporta cada canal en "+mesN.toLowerCase()+"?"}), bar,
      el("div",{class:"row",style:"gap:12px;flex-wrap:wrap;font-size:13px"}, part.map(c=>el("span",{}, el("i",{class:"dot38",style:`background:${COL[c.canal]||"#888"}`}), ` ${c.canal} ${String(c.partMes).replace(".",",")} %`)))); }
  // Una ficha por canal (se lee bien en el celular; máximo 5)
  const g = el("div",{class:"canales39"});
  X.canales.forEach(c=>{ const fila = (k,v,cl)=>el("div",{class:"f39"}, el("span",{text:k}), el("b",{class:cl||"",text:v}));
    g.append(el("div",{class:"canal39"}, el("div",{class:"row",style:"gap:6px"}, el("span",{text:ICO_CANAL[c.canal]||""}), el("b",{text:c.canal}), el("span",{class:"spacer"}), c.partMes!=null?el("span",{class:"pill",text:String(c.partMes).replace(".",",")+" %"}):null),
      el("div",{class:"v39",text:moneyK(c.mes.v)}), c.inicio ? el("div",{class:"notice",style:"padding:6px 8px;font-size:12.5px",text:"🗓️ "+c.inicio.texto}) : el("div",{class:"hint",text:mesN+" hasta hoy"}),
      c.ultimo ? fila("Último día facturado · "+fmtF(c.ultimo.fecha).slice(0,5), moneyK(c.ultimo.v)) : null, c.vsMesAnt!=null?fila("vs "+maN, pctTxt39(c.vsMesAnt), pctCls39(c.vsMesAnt)):null,
      c.vsAnioAnt!=null?fila("vs "+mesN.toLowerCase()+" "+X.anioAnt, pctTxt39(c.vsAnioAnt), pctCls39(c.vsAnioAnt)):null,
      fila("Año "+X.mes.slice(0,4), moneyK(c.anio.v)), c.vsAnioAntAcum!=null?fila("Año vs "+X.anioAnt, pctTxt39(c.vsAnioAntAcum), pctCls39(c.vsAnioAntAcum)):null,
      c.mes.ticket?fila("Ticket promedio", moneyK(c.mes.ticket)):null)); });
  card.append(g);
  card.append(el("p",{class:"hint",text:"Fuente: lo FACTURADO en Contabilium, con IVA y restando notas de crédito (igual al informe de Contabilium; Web y Grandes cuentas separados de Lima). Los locales facturan por tandas: el «último día facturado» puede no ser ayer. Para la venta diaria de Palermo, mirá los cierres de caja."}));
  if (T.comparaParcial) card.append(el("p",{class:"hint",text:"Las variaciones del total comparan solo los canales que tienen datos en los dos períodos."}));
  // Acciones por canal (días o meses flojos)
  if ((X.acciones||[]).length) card.append(el("h3",{text:"🎯 Acciones por canal"}),
    el("ol",{class:"pasos38"}, X.acciones.slice(0,5).map(a=>el("li",{}, el("b",{text:`${ICO_CANAL[a.canal]||""} ${a.canal} · ${a.titulo}: `}), a.accion, el("div",{class:"hint",text:"Por qué: "+a.porQue})))));
  card.append(el("p",{class:"hint",text:X.fuente+(X.sync&&X.sync.ts?" · actualizado "+fechaHora(X.sync.ts):"")}), botonesCanales());
  return card;
}
function botonesCanales(){
  const bx = el("button",{class:"btn sm",type:"button",text:"⬇️ Descargar Excel"}), bp = el("button",{class:"btn sm",type:"button",text:"⬇️ Descargar PDF"});
  const ir = async (b, fmt)=>{ spinBtn(b, fmt==="xlsx"?"Armando el Excel…":"Armando el PDF…");
    try{ const D = await apiS("descargaCanales"); await (fmt==="xlsx" ? exportarXLSX37(D) : exportarPDF37(D)); }
    catch(e){ toast(e && e.message==="load" ? "No se pudo cargar el generador de archivos. Revisá internet y probá de nuevo." : msgErr(e)); } unspin(b); };
  bx.onclick = ()=>ir(bx,"xlsx"); bp.onclick = ()=>ir(bp,"pdf");
  return el("div",{class:"row descargas37"}, el("span",{class:"hint",text:"Detalle por día (90 días), por mes, grandes cuentas y Google:"}), bx, bp);
}
/* 3.9zz28 · Top 10 de productos más vendidos (Contabilium, últimos 30 días, todos los puntos de venta). Se pide aparte
   porque la primera lectura del día recorre el detalle de cada comprobante (hasta ~1 minuto); después queda guardado 6 h. */
function cardTop10_28(){
  const caja = el("div",{class:"stack"}, el("div",{class:"skel28"}, el("span",{class:"spin28","aria-hidden":"true"}), el("span",{text:"Armando el ranking con las ventas de Contabilium… la primera vez del día puede tardar hasta un minuto."})));
  const card = el("div",{class:"card top28"}, el("h2",{text:"🏆 Top 10 de lo más vendido"}),
    el("p",{class:"lead",text:"Últimos 30 días, todos los puntos de venta. Talles y colores del mismo modelo van juntos."}), caja);
  apiS("topProductos").then(T=>{ caja.textContent="";
    if (!T || !T.top || !T.top.length){ caja.append(el("p",{class:"hint",text:"Sin ventas de productos en estos días."})); return; }
    const max = T.top[0].unidades || 1;
    caja.append(el("ol",{class:"top28-l"}, T.top.map((x,i)=>el("li",{style:`--i:${i}`},
      el("span",{class:"top28-n"+(i<3?" podio":""),text:String(i+1)}),
      el("div",{class:"top28-b"},
        el("div",{class:"top28-h"}, el("b",{text:capi(String(x.modelo).toLowerCase())}), el("span",{class:"top28-u num",text:x.unidades+" u"})),
        el("div",{class:"top28-bar","aria-hidden":"true"}, el("i",{style:`width:${Math.max(4,Math.round(x.unidades*100/max))}%`})),
        el("div",{class:"hint",text:`${moneyK(x.importe)} · ${(x.canales||[]).slice(0,3).map(c=>(ICO_CANAL[c.canal]||"")+" "+c.canal+" "+c.u).join(" · ")}`}))))),
      T.leidos!=null && T.leidos<T.comprobantes ? el("p",{class:"notice warn",text:`Ranking parcial: se leyeron ${T.leidos} de ${T.comprobantes} comprobantes (Contabilium respondió lento). Probá más tarde.`}) : null,
      el("p",{class:"hint",text:`Del ${fmtF(T.desde)} al ${fmtF(T.hasta)} · ${T.comprobantes} comprobantes · ${T.unidadesTotal} unidades en total. Sin bolsas ni packaging y restando devoluciones (notas de crédito).`}));
  }).catch(e=>{ caja.textContent=""; caja.append(el("p",{class:"notice warn",text:"No se pudo armar el ranking: "+msgErr(e)})); });
  return card;
}
function cardGrandes(K){
  const G = K && K.grandesCuentas; if (!G || !G.clientes) return null;
  // 3.9l · Temporada SS27 con la misma fuente que Finanzas: pedido (Control ingreso) y lo abonado (Contabilium + cuenta corriente)
  if (G.ss27 && G.ss27.cuentas.length){ const S = G.ss27;
    return el("div",{class:"card"}, el("h2",{text:"🤝 Grandes cuentas · temporada SS27"}),
      el("div",{class:"hkpis"}, hk("Pedido SS27", moneyK(S.pedido)), hk("Abonaron", moneyK(S.abono), S.pct!=null?`${S.pct} % del pedido`:"", "pos"),
        hk("Falta pagar", moneyK(S.faltaPagar), "", S.faltaPagar?"neg":""), hk("Ya despachado (facturado)", moneyK(S.facturado))),
      el("ol",{class:"top5"}, S.cuentas.map(c=>el("li",{}, el("b",{text:c.granCuenta}), ` · pidió ${moneyK(c.pedido)} · abonó ${moneyK(c.abono)}${c.pct!=null?` (${c.pct} %)`:""}`,
        el("span",{class:"hint",text:` · falta ${moneyK(c.faltaPagar)} · despachado ${moneyK(c.facturado)}${c.aFavor?` · a favor ${moneyK(c.aFavor)}`:""}`})))),
      el("p",{class:"hint",text:"Abonado = lo mayor entre las cobranzas de Contabilium y los pagos SS27 de la planilla de cuentas corrientes. Pedido: «Control ingreso Nueva temporada 27». Despachado: facturas de Contabilium desde el 1/9."}));
  }
  return el("div",{class:"card"}, el("h2",{text:"🤝 Grandes cuentas (franquicias y mayoristas)"}),
    el("p",{class:"lead",text:`${G.clientes} clientes de «Control ingreso Nueva temporada 27».`}),
    el("div",{class:"hkpis"},
      hk("Total pedido", G.pedido$?moneyK(G.pedido$):`${G.pedidoU} u`, G.pedido$?`${G.pedidoU} u`:""),
      hk("Total entregado", G.entregado$?moneyK(G.entregado$):`${G.entregadoU} u`, `${G.entregadoU} u${G.avance!=null?` · ${G.avance} %`:""}`),
      G.cobrado!=null ? hk("Total cobrado", moneyK(G.cobrado), "", "pos") : null,
      G.saldo!=null ? hk("Saldo pendiente", moneyK(G.saldo), "", G.saldo>0?"neg":"") : null),
    el("h3",{text:"Quiénes más compran"}),
    el("ol",{class:"top5"}, G.top.map(c=>el("li",{}, el("b",{text:c.nombre}), c.tipo?el("span",{class:"hint",text:" · "+c.tipo}):null,
      ` · ${c.pedido$?moneyK(c.pedido$):c.pedidoU+" u"}`, el("span",{class:"hint",text:` · entregado ${c.entregadoU} u${c.saldo?` · saldo ${moneyK(c.saldo)}`:""}`})))),
    el("p",{class:"hint",text:"El detalle de todos los clientes está en «Descargar Excel / PDF» de Ventas por canal."}));
}
/* ---------- Experiencia en Google ---------- */
function cardGoogle(K, recargar){
  const G = K && K.google, card = el("div",{class:"card",id:"google39"}, el("h2",{text:"⭐ Experiencia en Google"}));
  if (G && G.locales.length){
    card.append(el("p",{class:"lead",text:"Cómo estamos hoy en Google y qué hacer para mejorar, por local."}));
    const grid = el("div",{class:"split"});
    G.locales.forEach(l=>{ const b = el("div",{class:"g39"});
      b.append(el("div",{class:"row"}, el("h3",{style:"margin:0",text:l.local}), el("span",{class:"spacer"}), el("span",{class:"hint",text:"carga "+fmtF(l.fecha)+(l.desactualizado?" ⚠️":"")})));
      if (!l.fichaPropia) b.append(el("div",{class:"notice bad",text:"Sin ficha propia en Google."}));
      else b.append(el("div",{class:"hkpis"},
        hk("⭐ Calificación", String(l.calificacion).replace(".",","), l.vsMes?`${l.vsMes.calif>0?"+":""}${String(l.vsMes.calif).replace(".",",")} en el mes`:l.vsAnterior?`${l.vsAnterior.calif>0?"+":""}${String(l.vsAnterior.calif).replace(".",",")} vs carga anterior`:"", l.vsMes&&l.vsMes.calif<0||l.vsAnterior&&l.vsAnterior.calif<0?"neg":""),
        hk("💬 Reseñas", String(l.resenas), l.vsMes?`+${l.vsMes.resenas} en el mes`:l.vsAnterior?`+${l.vsAnterior.resenas} vs carga anterior`:""),
        hk("↩️ Respondidas", l.pctRespondidas!=null?l.pctRespondidas+" %":"–", l.sinResponder?`${l.sinResponder} sin responder`:"todas respondidas", l.sinResponder?"neg":"pos")));
      l.alertas.forEach(a=>b.append(el("div",{class:"notice "+(a.nivel==="rojo"?"bad":"warn"),style:"margin-top:6px",text:"⚠️ "+a.texto})));
      b.append(el("ol",{class:"pasos38"}, l.sugerencias.slice(0,3).map(t=>el("li",{text:t}))));
      grid.append(b); });
    card.append(grid, el("details",{}, el("summary",{text:"Recomendaciones generales"}), el("ul",{}, G.generales.map(t=>el("li",{text:t})))));
  } else card.append(el("p",{class:"lead",text:"Cargá los datos de Google de cada local (la app no puede leer Google Maps directamente)."}));
  if (tiene("kpi")) card.append(formGoogle(recargar));
  return card;
}
function formGoogle(recargar){
  const det = el("details",{class:"form39"}, el("summary",{class:"btn sm",text:"✏️ Cargar datos de Google"}));
  let local = "Palermo", ficha = "si";
  const segL = el("div",{class:"row seg38",role:"group","aria-label":"Local"}), segF = el("div",{class:"row seg38",role:"group","aria-label":"¿Tiene ficha propia?"});
  const pintar = () => { [...segL.children].forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.v===local))); [...segF.children].forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.v===ficha))); nums.hidden = ficha==="no"; };
  ["Palermo","Lima","Janette"].forEach(v=>segL.append(el("button",{class:"btn",type:"button","data-v":v,text:v,onclick:()=>{local=v;pintar();}})));
  [["si","Sí, tiene ficha propia"],["no","No tiene ficha propia"]].forEach(([v,t])=>segF.append(el("button",{class:"btn sm",type:"button","data-v":v,text:t,onclick:()=>{ficha=v;pintar();}})));
  const cal = el("input",{type:"text",inputmode:"decimal",placeholder:"Ej.: 4,6",maxlength:"3"}), res = el("input",{type:"number",inputmode:"numeric",min:"0",placeholder:"Ej.: 230"}),
    resp = el("input",{type:"number",inputmode:"numeric",min:"0",placeholder:"Ej.: 210"}), fec = el("input",{type:"date",value:hoy(),max:hoy()}),
    obs = el("input",{type:"text",maxlength:"300",placeholder:"Ej.: hay una ficha vieja con otro teléfono"});
  const nums = el("div",{class:"grid2"}, el("label",{class:"f"},"⭐ Calificación (1 a 5)",cal), el("label",{class:"f"},"💬 Cantidad de reseñas",res), el("label",{class:"f"},"↩️ Reseñas respondidas",resp));
  const ok = el("button",{class:"btn primary",type:"button",text:"💾 Guardar"});
  ok.onclick = async ()=>{ spinBtn(ok,"Guardando…");
    try{ await apiS("guardarGoogle", {local, fichaPropia:ficha, calificacion:cal.value, resenas:res.value, respondidas:resp.value, fecha:fec.value, observaciones:obs.value});
      toast("✅ Datos de Google de "+local+" guardados"); if (recargar) recargar(); }
    catch(e){ toast(msgErr(e)); unspin(ok); } };
  det.append(el("div",{class:"stack",style:"margin-top:10px"}, el("label",{class:"f"},"🏬 Local",segL), segF, nums, el("div",{class:"grid2"}, el("label",{class:"f"},"📅 Fecha",fec), el("label",{class:"f"},"📝 Observaciones",obs)), el("div",{class:"row"}, ok)));
  pintar();
  return det;
}

/* 3.9za · ¿Quién vendió más? Palermo, Lima y Janette: ranking del mes, comparaciones e hitos (mejor mes, piso de comisión). */
function cardQuienVendio(K){
  const Q = K && K.canales && K.canales.quien; if (!Q || !Q.lista.length) return null;
  const med = ["🥇","🥈","🥉"], mesN = capi(mesLargo(Q.mes).split(" ")[0]);
  const card = el("div",{class:"card quien39"}, el("h2",{text:`🏆 ¿Quién vendió más en ${mesN.toLowerCase()}${Q.cerrado?"":" (en curso)"}?`}),
    el("p",{class:"lead",text:`${ICO_CANAL[Q.lista[0].canal]||""} ${Q.lista[0].canal} fue el local que más vendió: ${moneyK(Q.lista[0].v)}${Q.lista[0].part!=null?` (${Q.lista[0].part} % de lo que vendieron los locales)`:""}.`}));
  card.append(el("ol",{class:"podio39"}, Q.lista.map((f,i)=>el("li",{},
    el("div",{class:"row",style:"gap:8px;flex-wrap:wrap;align-items:baseline"}, el("span",{text:med[i]||"•"}), el("b",{text:f.canal}), el("span",{class:"v39",text:moneyK(f.v)}),
      f.part!=null ? el("span",{class:"pill",text:f.part+" %"}) : null,
      f.vsMesAnt!=null ? el("span",{class:"pill "+pctCls39(f.vsMesAnt),text:pctTxt39(f.vsMesAnt)+" vs mes anterior"}) : null,
      f.vsAnioAnt!=null ? el("span",{class:"pill "+pctCls39(f.vsAnioAnt),text:pctTxt39(f.vsAnioAnt)+" vs año pasado"}) : null),
    f.hitos.length ? el("ul",{class:"ant38-av"}, f.hitos.map(h=>el("li",{text:(/comisión/.test(h)&&f.superaPiso?"💰 ":/piso/.test(h)?"📉 ":"⭐ ")+h}))) : null))));
  if (Q.enCurso && Q.enCurso.length) card.append(el("p",{class:"hint",text:`${capi(mesLargo(Q.mesHoy).split(" ")[0])} en curso: `+Q.enCurso.map(f=>`${f.canal} ${moneyK(f.v)}${f.piso?` (piso de comisión ${moneyK(f.piso)}: ${f.v>=f.piso?"ya lo superó":"faltan "+moneyK(f.piso-f.v)})`:""}`).join(" · ")+"."}));
  card.append(el("p",{class:"hint",text:"Facturado en Contabilium, con IVA y neto de notas de crédito."}));
  return card;
}

/* 3.9ze · Plan de pagos de las grandes cuentas (para Thomas y María, con PIN): por cada una, el pedido inicial (se llevó + falta
   enviar), cuánto abonó, cuánto debería haber abonado según la regla (seña 50 % + 50 % de lo SS27 de cada factura; Córdoba paga lo
   entregado) y, si la última factura no tiene pagos, cuánto le falta abonar. */
let PLANGC39 = null;
const puedePlanGC39 = () => !!(S.user && (S.user.dueno || (S.user.rol==="admin" && String(S.user.legajo||"").toUpperCase()==="MARIA")));
function cardPlanPagos39(){
  if (!puedePlanGC39()) return null;
  const box = el("div",{class:"stack"}), card = el("div",{class:"card"}, el("h2",{text:"🤝 Grandes cuentas: cuánto abonaron y cuánto falta"}),
    el("p",{class:"lead",text:"Del pedido inicial (lo que se llevaron + lo que falta enviar): seña del 50 % y, por cada factura con artículos SS27, el 50 % de lo que se llevan. La Plata y Rosario siguen esta regla; las demás (Córdoba, Uruguay) pagan y se despacha, y se toma el saldo de la planilla de cuenta corriente."}), box);
  // 3.9zg · se abre solo, sin PIN (para que Thomas entre directo)
  const b = el("button",{class:"btn primary",type:"button",text:"Ver"});
  const cargar = async (f, btn) => { spinBtn(btn, f ? "Leyendo Contabilium…" : "Buscando…"); try{ PLANGC39 = await apiS("planPagosGrandes", !!f); pintarPlan39(box, cargar); }catch(e){ toast(msgErr(e)); unspin(btn); } };
  b.onclick = ()=>cargar(false, b);
  if (PLANGC39) pintarPlan39(box, cargar); else { box.append(b); cargar(false, b); }
  return card;
}
const EST_FAC39 = { "pagada":"✅ Pagada", "parcial":"🟡 Pago parcial", "sin pago":"🔴 Sin pago" };
/* 3.9zz25 · Regla del 50 % SIN descontar dos veces (decisión de María, 26/11): el saldo a favor de la cta. cte. ya está dentro
   de «abonó» (es la seña adelantada de lo que falta entregar), así que «debe hoy» es lo que pide la regla, sin imputarle el saldo otra vez. */
function sinDoble39(R){
  if (!R || !R.cuentas || R._sinDoble) return R;
  R.cuentas.forEach(c=>{ if (c.imputaConSaldo && c.reglaFaltaAbonar!=null){ c.faltaAbonar = c.reglaFaltaAbonar; c.imputaConSaldo = false; c.saldoEsSena = true; } });
  // 3.9zz25 · María (26/11): la regla del 50 % es SOLO para La Plata y Rosario. Las demás (Córdoba, Uruguay…) pagan y se despacha: «debe hoy» = cuenta corriente de la planilla de Ivana.
  R.cuentas.filter(c=>!/plata|rosario/i.test(c.granCuenta) && c.ccSaldo!=null && isFinite(c.ccSaldo)).forEach(c=>{
    c.segunPlanilla = true; c.faltaAbonar = Math.max(0, Math.round(c.ccSaldo)); c.aFavor = Math.max(0, -Math.round(c.ccSaldo)); c.saldoEsSena = false;
    if (c.ultima) c.ultima.sinPago = false;
    c.regla = "No sigue la regla del 50 %: paga y se despacha. Lo que debe es el saldo de la cuenta corriente (planilla de Ivana)."; });
  if (R.total) R.total.faltaAbonar = R.cuentas.reduce((a,c)=>a+(c.faltaAbonar||0),0);
  R._sinDoble = true; return R;
}
function pintarPlan39(box, cargar){
  const R = sinDoble39(PLANGC39), T = R.total; box.textContent = "";
  const bA = el("button",{class:"btn sm",type:"button",text:"🔄 Leer de nuevo"}); bA.onclick = ()=>cargar(true, bA);
  box.append(el("div",{class:"kpis"},
    kpi("Pedido inicial", moneyK(T.pedido), `se llevaron ${moneyK(T.seLlevo)} · falta enviar ${moneyK(T.faltaEnviar)}`),
    kpi("Abonaron", moneyK(T.abono), `debían ${moneyK(T.debiaAbonar)} a hoy`, "ok"),
    kpi("Falta abonar hoy", moneyK(T.faltaAbonar), T.faltaAbonar ? "según la regla de pagos" : "están al día", T.faltaAbonar?"bad":"ok")),
    el("h3",{text:"📋 Resumen general"}), tablaResumen39(R),
    el("p",{class:"hint"}, `Leído el ${new Date(R.leida).toLocaleString("es-AR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})}. Temporada SS27 desde ${R.desde.split("-").reverse().join("/")}. `, bA));
  const fd = f => f.split("-").reverse().join("/");
  R.cuentas.forEach(c=>{
    const ult = c.ultima && c.ultima.sinPago ? el("p",{class:"notice bad",text:`🔴 Sin pagos desde la última factura (${c.ultima.factura}, ${fd(c.ultima.fecha)}): le falta abonar ${money(c.ultima.falta)}${c.sena?" (el 50 % de lo que se llevó)":""}.`}) : null;
    const tb = el("tbody"); c.movimientos.slice().reverse().forEach(m=>tb.append(el("tr",{class:m.tipo==="pago"?"mov-pago39":"mov-fac39"},
      el("td",{text:fd(m.fecha)}), el("td",{}, m.tipo==="pago"?"💵 ":"📦 ", m.detalle, m.tipo==="factura"?el("small",{class:"hint",text:` · debe abonar ${money(m.aPagar)} · ${(EST_FAC39[m.estado]||"").replace(/^\S+\s/,"").toLowerCase()}`}):null),
      el("td",{class:"n"+(m.tipo==="pago"?" ok-t":""),text:(m.tipo==="pago"?"− ":"")+money(m.monto)}), el("td",{class:"n",text:m.tipo==="pago"?money(c.pedido-m.queda):""}))));
    box.append(el("details",{class:"card det39",open:c.faltaAbonar>0?"":null},
      el("summary",{}, el("b",{text:c.granCuenta}), " · ", el("b",{class:c.faltaAbonar?"bad-t":"ok-t",text:c.faltaAbonar?`hoy debe ${moneyK(c.faltaAbonar)}`:"al día"})),
      el("div",{class:"plan-res39"},
        el("div",{}, el("small",{text:"Pedido inicial"}), el("b",{text:money(c.pedido)})),
        el("div",{}, el("small",{text:"Abonó"}), el("b",{class:"ok-t",text:money(c.abono)})),
        el("div",{}, el("small",{text:"Se llevó"}), el("b",{text:money(c.seLlevo)})),
        el("div",{}, el("small",{text:"Falta enviar (planilla)"}), el("b",{text:c.faltaEnviarPlanilla!=null?money(c.faltaEnviarPlanilla):money(c.faltaEnviar)}), c.faltaEnviarU!=null?el("small",{class:"hint",text:` ${c.faltaEnviarU} u de ${c.pedidoU} pedidas`}):null),
        el("div",{}, el("small",{text:"Hoy debe"}), el("b",{class:c.faltaAbonar?"bad-t":"ok-t",text:c.faltaAbonar?money(c.faltaAbonar):"$ 0"}))),
      c.pedido ? el("div",{class:"plan39"}, el("span",{style:`width:${Math.min(100,Math.round(c.abono/c.pedido*100))}%`})) : null,
      ult,
      sinFac39(c),
      c.segunPlanilla ? el("p",{class:"notice "+(c.faltaAbonar?"warn":"ok"),text:`${c.granCuenta} no sigue la regla del 50 %: paga y se despacha. Según la cuenta corriente (planilla de Ivana) ${c.ccSaldo>0?"debe "+money(c.ccSaldo):c.ccSaldo<0?"tiene "+money(-c.ccSaldo)+" a favor":"está en $ 0"}.`}) : c.ccSaldo!=null ? concil39(c) : null,
      el("h3",{text:"Estado de cuenta"}), tablaCuenta39(c),
      el("h3",{text:"Pagos y entregas, por fecha"}),
      c.movimientos.length ? el("div",{class:"tablewrap"}, el("table",{class:"compact"}, el("thead",{}, el("tr",{}, ...["Fecha","Movimiento","Importe","Total abonado a esa fecha"].map((h,i)=>el("th",{class:i>=2?"n":null,text:h})))), tb)) : el("p",{class:"hint",text:"Sin pagos ni facturas todavía."}),
      el("p",{class:"hint",text:c.regla}),
      (()=>{ const x = el("button",{class:"btn sm",type:"button",text:`⬇️ Excel de ${c.granCuenta}`}), p = el("button",{class:"btn sm",type:"button",text:`⬇️ PDF de ${c.granCuenta}`});
        x.onclick = ()=>bajarPlan39(x,"xlsx",[c],false); p.onclick = ()=>bajarPlan39(p,"pdf",[c],false); return el("div",{class:"row descargas37"}, x, p); })()));
  });
  // 3.9zg · descargas: general (resumen + cada cliente) o de un cliente solo
  const bx = el("button",{class:"btn sm",type:"button",text:"⬇️ Excel general"}), bp = el("button",{class:"btn sm",type:"button",text:"⬇️ PDF general"});
  bx.onclick = ()=>bajarPlan39(bx, "xlsx", R.cuentas, true); bp.onclick = ()=>bajarPlan39(bp, "pdf", R.cuentas, true);
  box.append(el("div",{class:"row descargas37"}, el("span",{class:"hint",text:"Resumen general y una hoja por cliente:"}), bx, bp));
}
/* 3.9zz25 · Planilla de pedidos vs Contabilium: mercadería entregada sin facturar o facturada de más que lo entregado */
function sinFac39(c){
  if (c.sinFacturar==null || Math.abs(c.sinFacturar) < 1000) return null;
  return c.sinFacturar > 0
    ? el("p",{class:"notice warn",text:`📦 Según la planilla se le entregaron ${money(c.entregadoPlanilla)} (${c.entregadoU} u) y en Contabilium hay ${money(c.seLlevo)} facturados de SS27: quedan ${money(c.sinFacturar)} entregados sin facturar. La cuenta corriente y «debe hoy» se calculan sobre lo facturado.`})
    : el("p",{class:"notice warn",text:`📦 En Contabilium hay ${money(c.seLlevo)} facturados de SS27 y según la planilla se le entregaron ${money(c.entregadoPlanilla)} (${c.entregadoU} u): hay ${money(-c.sinFacturar)} facturados de más que lo entregado. Revisá si falta cargar entregas en la planilla o si se facturó por adelantado.`});
}
/* 3.9zz23 · Conciliación con la cuenta corriente (pedido de María): lo que pide la regla del 50 %, menos la seña adelantada de
   lo que falta entregar, más los otros movimientos de la cuenta = saldo de la cuenta corriente. Con saldo a favor, se imputa con su saldo. */
function concil39(c){
  if (c.ccSaldo == null || !isFinite(c.ccSaldo)) return null;
  const D = Math.round((c.debiaAbonar||0) - (c.abono||0)), S = c.senaPendiente||0, O = Math.round(c.ccSaldo - (D - S));
  const fila = (t,v,cls) => el("tr",{class:cls||null}, el("td",{text:t}), el("td",{class:"n",text:v}));
  const sg = v => v < 0 ? `${money(-v)} a favor` : money(v);
  const rows = [fila(D >= 0 ? "Según la regla del 50 %, le faltaría abonar" : "Según la regla del 50 %, abonó de más", D >= 0 ? money(D) : "− "+money(-D))];
  if (S) rows.push(fila(`− Seña adelantada de lo que falta entregar (50 % de ${money(c.faltaEnviar)})`, "− "+money(S)));
  if (Math.abs(O) >= 1) rows.push(fila(`${O > 0 ? "+" : "−"} Otros movimientos de la cuenta corriente (saldo anterior a SS27, facturas o partes que no son SS27, notas de crédito, diferencias entre Contabilium y la planilla)`, (O > 0 ? "+ " : "− ")+money(Math.abs(O))));
  rows.push(fila("= Saldo de la cuenta corriente", sg(c.ccSaldo), "tot38"));
  rows.push(fila("Resta pagar del pedido total (saldo de la cuenta corriente + lo que falta entregar)", sg(c.restaPedido||0)));
  return el("div",{},
    el("h3",{text:"Conciliación con la cuenta corriente"}),
    c.saldoEsSena && c.ccSaldo < 0 ? el("p",{class:"notice ok",text:`Los ${money(-c.ccSaldo)} a favor de la cuenta corriente son la seña adelantada de lo que todavía falta entregar: ya están contados en «Abonó», por eso no se descuentan otra vez. Según la regla del 50 %, hoy debe ${c.faltaAbonar?money(c.faltaAbonar):"$ 0"}.`}) : null,
    c.imputaConSaldo ? (c.faltaAbonar
      ? el("p",{class:"notice warn",text:`Tiene ${money(-c.ccSaldo)} a favor en la cuenta corriente: se imputa contra los ${money(c.reglaFaltaAbonar)} que pide la regla del 50 %. No alcanza: hoy debe abonar ${money(c.faltaAbonar)}.`})
      : el("p",{class:"notice ok",text:`Tiene ${money(-c.ccSaldo)} a favor en la cuenta corriente: alcanza para cubrir los ${money(c.reglaFaltaAbonar)} que pide la regla del 50 %. Hoy no tiene que abonar nada.`})) : null,
    el("div",{class:"tablewrap"}, el("table",{class:"compact"}, el("tbody",{}, ...rows))));
}
/* ---------- 3.9zg · Resumen general (como la planilla) + descargas Excel/PDF general o por cliente ---------- */
const fdd39 = f => f ? f.split("-").reverse().join("/") : "";
const EST39 = { "pagada":["Pagada","ok"], "parcial":["Pago parcial","par"], "sin pago":["Pendiente","pen"] };
function ultTxt39(c){ if (!c.ultima) return "—"; const f = (c.facturas||[]).find(x=>x.factura===c.ultima.factura); const e = f ? f.estado : (c.ultima.falta>0?"sin pago":"pagada");
  return (EST39[e]||EST39["sin pago"])[0] + ": " + c.ultima.factura; }
function filaRes39(c){ return [c.granCuenta, c.pedido, c.sena||null, c.sena ? (c.senaCubierta||0) : null, c.seLlevo, c.abono, c.faltaAbonar, c.faltaEnviarPlanilla!=null?c.faltaEnviarPlanilla:c.faltaEnviar, ultTxt39(c)]; }
const COLS_RES39 = ["Cliente","Pedido inicial","Anticipo requerido","Anticipo abonado","Facturado (SS27)","Abonado total","Debe hoy","Falta entregar (planilla)","Última factura"];
/** Filas del estado de cuenta: el anticipo (azul) y cada factura en orden de fecha. */
function filasPlan39(c){
  const F = [];
  if (c.sena){ const ab = c.senaCubierta||0; F.push({ anticipo:true, fecha:"", factura:"Anticipo 50 % del pedido", lleva:null, aPagar:c.sena, pagos:ab, falta:Math.max(0,c.sena-ab), estado: ab>=c.sena-1?"pagada":ab>0?"parcial":"sin pago" }); }
  (c.facturas||[]).slice().sort((a,b)=>a.fecha.localeCompare(b.fecha)||a.factura.localeCompare(b.factura))
    .forEach(f=>F.push({ fecha:f.fecha, factura:f.factura, lleva:f.ss27, aPagar:f.aPagar, pagos:f.cubierto, falta:f.falta, estado:f.estado }));
  return F;
}
function tablaResumen39(R){
  const T = R.cuentas.reduce((t,c)=>{ const f = filaRes39(c); for (let i=1;i<8;i++) t[i] += (f[i]||0); return t; }, [0,0,0,0,0,0,0,0]);
  const td = (v,i,cls) => el("td",{class:(i>0&&i<8?"n":"")+(cls?" "+cls:""), text: i>0&&i<8 ? (v==null?"–":money(v)) : (v||"")});
  return el("div",{class:"tablewrap res39"}, el("table",{class:"compact"},
    el("thead",{}, el("tr",{}, ...COLS_RES39.map((h,i)=>el("th",{class:i>0&&i<8?"n":null,text:h})))),
    el("tbody",{}, ...R.cuentas.map(c=>{ const f = filaRes39(c), e = /^Pendiente/.test(f[8]) ? "bad-t" : /^Pago parcial/.test(f[8]) ? "warn-t" : "ok-t";
      return el("tr",{}, ...f.map((v,i)=>td(v,i, i===0 ? "b" : i===6 ? (v ? "bad-t" : "b ok-t") : i===8 ? e : ""))); })),
    el("tfoot",{}, el("tr",{}, el("td",{class:"b",text:"Total"}), ...T.slice(1).map((v,i)=>td(v,i+1,"b")), el("td",{})))));
}
function tablaCuenta39(c){
  const tb = el("tbody"); filasPlan39(c).forEach(f=>{ const e = EST39[f.estado]||EST39["sin pago"];
    tb.append(el("tr",{class:f.anticipo?"fila-ant39":"fila-"+e[1]+"39"}, el("td",{text:fdd39(f.fecha)||"—"}), el("td",{text:f.factura}),
      el("td",{class:"n",text:f.lleva==null?"":money(f.lleva)}), el("td",{class:"n",text:money(f.aPagar)}), el("td",{class:"n",text:money(f.pagos)}),
      el("td",{class:"n b",text:money(f.falta)}), el("td",{text:e[0]}))); });
  return el("div",{class:"tablewrap"}, el("table",{class:"compact estado39"}, el("thead",{}, el("tr",{}, ...["Fecha","Factura","Se llevó",c.sena?"50 % a abonar":"A abonar","Pagos recibidos","Saldo pendiente","Estado"].map((h,i)=>el("th",{class:i>=2&&i<=5?"n":null,text:h})))), tb));
}
async function bajarPlan39(btn, fmt, cuentas, general){
  spinBtn(btn, fmt==="xlsx" ? "Armando el Excel…" : "Armando el PDF…");
  try{ await (fmt==="xlsx" ? xlsxPlan39 : pdfPlan39)(PLANGC39, cuentas, general); }catch(e){ toast(msgErr(e)); }
  unspin(btn);
}
const COL39 = { azul:"FF1F4E79", azulF:"FFDDEBF7", ok:"FFE2F5E9", par:"FFFFF2CC", pen:"FFFDE2E2", gris:"FFEDEDED", txt:"FF5F5F68" };
async function xlsxPlan39(R, cuentas, general){
  await loadLibs("xlsx");
  const wb = new ExcelJS.Workbook(); wb.creator = "Hey Blackk"; wb.created = new Date();
  const pie = `Datos leídos el ${new Date(R.leida).toLocaleString("es-AR",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"})} · Solo temporada SS27 (desde ${fdd39(R.desde)}) · Fuentes: Control ingreso (pedidos), cuenta corriente de mayoristas y Contabilium (facturas y recibos).`;
  const $f = '"$" #,##0', borde = {top:{style:"thin",color:{argb:"FFD0D0D8"}},bottom:{style:"thin",color:{argb:"FFD0D0D8"}},left:{style:"thin",color:{argb:"FFD0D0D8"}},right:{style:"thin",color:{argb:"FFD0D0D8"}}};
  const titulo = (ws, txt, n) => { ws.mergeCells(1,1,1,n); const c = ws.getCell(1,1); c.value = txt; c.font = {bold:true,size:16,color:{argb:"FFFFFFFF"}}; c.fill = fill(COL39.azul); c.alignment = {vertical:"middle"}; ws.getRow(1).height = 30;
    ws.mergeCells(2,1,2,n); const d = ws.getCell(2,1); d.value = pie; d.font = {italic:true,size:9,color:{argb:COL39.txt}}; d.alignment = {wrapText:true,vertical:"top"}; ws.getRow(2).height = 28; };
  const cab = (ws, r, cols) => { const row = ws.getRow(r); row.values = cols; row.height = 30; row.eachCell(c=>{ c.font={bold:true,color:{argb:"FFFFFFFF"}}; c.fill=fill(COL39.azul); c.alignment={horizontal:"center",vertical:"middle",wrapText:true}; c.border=borde; }); };
  const L = n => String.fromCharCode(64+n);
  if (general){
    const ws = wb.addWorksheet("Resumen", {views:[{state:"frozen",ySplit:4}], pageSetup:{orientation:"landscape",paperSize:9,fitToPage:true,fitToWidth:1,fitToHeight:0}});
    titulo(ws, "GRANDES CUENTAS SS27 · Resumen general", 9); cab(ws, 4, COLS_RES39);
    cuentas.forEach((c,i)=>{ const r = ws.getRow(5+i); r.values = filaRes39(c);
      r.eachCell({includeEmpty:true},(x,j)=>{ if (j>9) return; x.border = borde; if (j>=2&&j<=8){ x.numFmt = $f; if (x.value==null) x.value = "-", x.alignment={horizontal:"right"}; } });
      r.getCell(1).font = {bold:true}; r.getCell(7).font = {bold:true, color:{argb: c.faltaAbonar ? "FFC00000" : "FF1E7B34"}};
      const u = r.getCell(9); u.fill = fill(/^Pendiente/.test(u.value) ? COL39.pen : /^Pago parcial/.test(u.value) ? COL39.par : COL39.ok); });
    const tr = ws.getRow(5+cuentas.length); tr.getCell(1).value = "TOTAL";
    for (let j=2;j<=8;j++){ const res = cuentas.reduce((a,c)=>a+(Number(filaRes39(c)[j-1])||0),0); tr.getCell(j).value = {formula:`SUM(${L(j)}5:${L(j)}${4+cuentas.length})`, result:res}; tr.getCell(j).numFmt = $f; }
    for (let j=1;j<=9;j++){ const x = tr.getCell(j); x.font = {bold:true}; x.fill = fill(COL39.azulF); x.border = borde; }
    let r = 7+cuentas.length; const av = [].concat(...cuentas.map(c=>(c.avisos||[]).map(a=>[c.granCuenta,a])));
    if (av.length){ ws.mergeCells(r,1,r,9); const h = ws.getCell(r,1); h.value = "AVISOS PARA REVISAR"; h.font = {bold:true,color:{argb:"FFFFFFFF"}}; h.fill = fill(COL39.azul); r++;
      av.forEach(([k,a])=>{ ws.getCell(r,1).value = k; ws.getCell(r,1).font = {bold:true}; ws.mergeCells(r,2,r,9); const x = ws.getCell(r,2); x.value = a; x.alignment = {wrapText:true,vertical:"top"}; x.fill = fill(/Sin pagos|No hay pagos|no completó/i.test(a) ? COL39.pen : COL39.par); ws.getRow(r).height = Math.max(18, Math.ceil(a.length/110)*15); r++; }); r++; }
    ws.mergeCells(r,1,r,9); ws.getCell(r,1).value = "Regla: Rosario, La Plata y Uruguay abonan un anticipo del 50 % del pedido inicial y el 50 % de cada entrega facturada (artículos SS27). Córdoba no tiene anticipo: abona lo que se lleva, a medida que se le entrega. «Debe hoy» = lo que ya tendría que haber abonado según esa regla menos lo abonado.";
    ws.getCell(r,1).alignment = {wrapText:true}; ws.getCell(r,1).font = {italic:true,size:9,color:{argb:COL39.txt}}; ws.getRow(r).height = 30; r += 2;
    [["Pagada / al día",COL39.ok],["Pago parcial",COL39.par],["Pendiente",COL39.pen],["Pedido y anticipo",COL39.azulF]].forEach(([t,c])=>{ ws.getCell(r,1).value = t; ws.getCell(r,1).fill = fill(c); ws.getCell(r,1).border = borde; r++; });
    [20,16,18,17,17,16,16,16,30].forEach((w,i)=>ws.getColumn(i+1).width = w);
  }
  cuentas.forEach(c=>{
    const ws = wb.addWorksheet(String(c.granCuenta).replace(/[\\\/\?\*\[\]:]/g," ").slice(0,31), {pageSetup:{orientation:"landscape",paperSize:9,fitToPage:true,fitToWidth:1,fitToHeight:0}});
    titulo(ws, `${String(c.granCuenta).toUpperCase()} · Estado de cuenta SS27`, 7);
    const tiles = [["Pedido inicial",c.pedido,COL39.azulF],["Entregado (SS27)",c.seLlevo,COL39.gris],["Abonado total",c.abono,COL39.ok],["Debe hoy",c.faltaAbonar,c.faltaAbonar?COL39.pen:COL39.ok],["Falta entregar",c.faltaEnviar,COL39.gris]];
    tiles.forEach(([t,v,col],i)=>{ const a = ws.getCell(4,i+1), b = ws.getCell(5,i+1); a.value = t; a.font = {bold:true,size:9,color:{argb:COL39.txt}}; b.value = v; b.numFmt = $f; b.font = {bold:true,size:13};
      [a,b].forEach(x=>{ x.fill = fill(col); x.border = borde; x.alignment = {horizontal:"center",vertical:"middle",wrapText:true}; }); });
    ws.getRow(5).height = 24; let r = 7;
    if (c.ultima && c.ultima.sinPago){ ws.mergeCells(r,1,r,7); const x = ws.getCell(r,1); x.value = `⚠ Sin pagos desde la última factura (${c.ultima.factura}, ${fdd39(c.ultima.fecha)}): le falta abonar $ ${Math.round(c.ultima.falta).toLocaleString("es-AR")}.`; x.font = {bold:true,color:{argb:"FFC00000"}}; x.fill = fill(COL39.pen); r += 2; }
    cab(ws, r, ["Fecha","Factura","Importe de lo que se llevó",c.sena?"50 % a abonar":"A abonar (100 %)","Pagos recibidos","Saldo pendiente","Estado"]); const r0 = ++r;
    filasPlan39(c).forEach(f=>{ const e = EST39[f.estado]||EST39["sin pago"], row = ws.getRow(r); row.values = [f.anticipo ? "Pedido" : fdd39(f.fecha), f.factura, f.lleva==null ? c.pedido : f.lleva, f.aPagar, f.pagos, f.falta, e[0]];
      for (let j=1;j<=7;j++){ const x = row.getCell(j); x.border = borde; x.fill = fill(f.anticipo ? COL39.azulF : COL39[e[1]]); if (j>=3&&j<=6) x.numFmt = $f; }
      if (f.anticipo) row.getCell(2).value = "Anticipo 50 % (sobre el pedido inicial)"; row.getCell(6).font = {bold:true}; r++; });
    const tr = ws.getRow(r); tr.getCell(1).value = "TOTAL";
    [4,5,6].forEach(j=>{ const res = filasPlan39(c).reduce((a,f)=>a+[0,0,0,f.aPagar,f.pagos,f.falta][j-1],0); tr.getCell(j).value = {formula:`SUM(${L(j)}${r0}:${L(j)}${r-1})`, result:res}; tr.getCell(j).numFmt = $f; });
    for (let j=1;j<=7;j++){ const x = tr.getCell(j); x.font = {bold:true}; x.fill = fill(COL39.azulF); x.border = borde; } r += 2;
    const pagos = (c.movimientos||[]).filter(m=>m.tipo==="pago");
    cab(ws, r, ["Fecha","Pago","Importe","Total abonado a esa fecha"]); r++;
    if (!pagos.length){ ws.getCell(r,1).value = "Sin pagos registrados."; r++; }
    pagos.forEach(m=>{ const row = ws.getRow(r); row.values = [fdd39(m.fecha), m.detalle, m.monto, c.pedido - m.queda]; [3,4].forEach(j=>row.getCell(j).numFmt = $f); for (let j=1;j<=4;j++){ row.getCell(j).border = borde; row.getCell(j).fill = fill(COL39.ok); } r++; });
    r++; [c.regla].concat(c.avisos||[]).forEach(t=>{ ws.mergeCells(r,1,r,7); const x = ws.getCell(r,1); x.value = t; x.alignment = {wrapText:true}; x.font = {italic:true,size:9,color:{argb:COL39.txt}}; ws.getRow(r).height = Math.max(16, Math.ceil(t.length/120)*14); r++; });
    [14,40,22,18,18,18,16].forEach((w,i)=>ws.getColumn(i+1).width = w);
  });
  const buf = await wb.xlsx.writeBuffer(), nom = general ? "Grandes_cuentas_SS27" : "Estado_de_cuenta_SS27_" + String(cuentas[0].granCuenta).replace(/\W+/g,"_");
  guardar(`${nom}_${sello37()}.xlsx`, new Blob([buf],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"}));
}
async function pdfPlan39(R, cuentas, general){
  await loadLibs("pdf");
  const { jsPDF } = window.jspdf, doc = new jsPDF({orientation:"landscape", unit:"pt", format:"a4"});
  const W = doc.internal.pageSize.getWidth(), H = doc.internal.pageSize.getHeight(), M = 28;
  const pl = v => v==null ? "–" : "$ " + Math.round(v).toLocaleString("es-AR");
  const AZ = [31,78,121], CF = { ok:[226,245,233], par:[255,242,204], pen:[253,226,226], ant:[221,235,247] };
  const pie = `Datos leídos el ${new Date(R.leida).toLocaleString("es-AR",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"})} · Solo temporada SS27 · Fuentes: Control ingreso, cuenta corriente de mayoristas y Contabilium.`;
  const cabeza = t => { doc.setFillColor(...AZ); doc.rect(M, 22, W-2*M, 26, "F"); doc.setFont("helvetica","bold"); doc.setFontSize(14); doc.setTextColor(255); doc.text(t, M+8, 40);
    doc.setFont("helvetica","italic"); doc.setFontSize(8); doc.setTextColor(95,95,104); doc.text(pie, M, 62, {maxWidth:W-2*M}); doc.setTextColor(0); };
  const base = { theme:"grid", margin:{left:M,right:M,bottom:34}, styles:{fontSize:8.5,cellPadding:3.2,lineColor:[208,208,216],lineWidth:0.4,textColor:[20,20,22],valign:"middle"},
    headStyles:{fillColor:AZ,textColor:255,fontStyle:"bold",halign:"center"}, footStyles:{fillColor:CF.ant,textColor:[20,20,22],fontStyle:"bold"} };
  let primera = true; const nueva = () => { if (!primera) doc.addPage(); primera = false; };
  if (general){
    nueva(); cabeza("GRANDES CUENTAS SS27 · Resumen general");
    const T = [1,2,3,4,5,6,7].map(j=>cuentas.reduce((a,c)=>a+(Number(filaRes39(c)[j])||0),0));
    doc.autoTable(Object.assign({}, base, { startY:74, head:[COLS_RES39], body:cuentas.map(c=>filaRes39(c).map((v,j)=>j>0&&j<8?pl(v):v)), foot:[["TOTAL",...T.map(pl),""]],
      columnStyles:Object.fromEntries([1,2,3,4,5,6,7].map(j=>[j,{halign:"right"}])),
      didParseCell:d=>{ if (d.section==="foot" && d.column.index>0) d.cell.styles.halign = "right";
        if (d.section==="body"){ const c = cuentas[d.row.index]; if (d.column.index===0) d.cell.styles.fontStyle = "bold";
          if (d.column.index===6){ d.cell.styles.fontStyle = "bold"; d.cell.styles.textColor = c.faltaAbonar ? [192,0,0] : [30,123,52]; }
          if (d.column.index===8){ const v = String(d.cell.raw); d.cell.styles.fillColor = /^Pendiente/.test(v) ? CF.pen : /^Pago parcial/.test(v) ? CF.par : CF.ok; } } } }));
    let y = doc.lastAutoTable.finalY + 16; const av = [].concat(...cuentas.map(c=>(c.avisos||[]).map(a=>[c.granCuenta,a])));
    if (av.length) doc.autoTable(Object.assign({}, base, { startY:y, head:[["Cliente","Avisos para revisar"]], body:av, columnStyles:{0:{fontStyle:"bold",cellWidth:90}},
      didParseCell:d=>{ if (d.section==="body" && d.column.index===1) d.cell.styles.fillColor = /Sin pagos|No hay pagos|no completó/i.test(d.cell.raw) ? CF.pen : CF.par; } }));
    y = (av.length ? doc.lastAutoTable.finalY : y) + 14; if (y > H-60){ doc.addPage(); y = 40; }
    doc.setFont("helvetica","italic"); doc.setFontSize(8); doc.setTextColor(95,95,104);
    doc.text(doc.splitTextToSize("Regla: Rosario, La Plata y Uruguay abonan un anticipo del 50 % del pedido inicial y el 50 % de cada entrega facturada (artículos SS27). Córdoba no tiene anticipo: abona lo que se lleva, a medida que se le entrega. «Debe hoy» = lo que ya tendría que haber abonado según esa regla menos lo abonado.", W-2*M), M, y); doc.setTextColor(0);
  }
  cuentas.forEach(c=>{
    nueva(); cabeza(`${String(c.granCuenta).toUpperCase()} · Estado de cuenta SS27`);
    const tiles = [["Pedido inicial",c.pedido,CF.ant],["Entregado (SS27)",c.seLlevo,[237,237,237]],["Abonado total",c.abono,CF.ok],["Debe hoy",c.faltaAbonar,c.faltaAbonar?CF.pen:CF.ok],["Falta entregar",c.faltaEnviar,[237,237,237]]];
    const tw = (W-2*M-4*6)/5; tiles.forEach(([t,v,col],i)=>{ const x = M+i*(tw+6); doc.setFillColor(...col); doc.roundedRect(x, 72, tw, 38, 4, 4, "F");
      doc.setFont("helvetica","normal"); doc.setFontSize(7.5); doc.setTextColor(95,95,104); doc.text(t, x+6, 84); doc.setFont("helvetica","bold"); doc.setFontSize(11.5); doc.setTextColor(20,20,22); doc.text(pl(v), x+6, 102); });
    let y = 122;
    if (c.ultima && c.ultima.sinPago){ doc.setFillColor(...CF.pen); doc.rect(M, y, W-2*M, 18, "F"); doc.setFont("helvetica","bold"); doc.setFontSize(9); doc.setTextColor(192,0,0);
      doc.text(`Sin pagos desde la última factura (${c.ultima.factura}, ${fdd39(c.ultima.fecha)}): le falta abonar ${pl(c.ultima.falta)}.`, M+6, y+12.5); doc.setTextColor(0); y += 26; }
    const F = filasPlan39(c);
    doc.autoTable(Object.assign({}, base, { startY:y, head:[["Fecha","Factura","Importe de lo que se llevó",c.sena?"50 % a abonar":"A abonar (100 %)","Pagos recibidos","Saldo pendiente","Estado"]],
      body:F.map(f=>[f.anticipo?"Pedido":fdd39(f.fecha), f.anticipo?"Anticipo 50 % (sobre el pedido inicial)":f.factura, pl(f.lleva==null?c.pedido:f.lleva), pl(f.aPagar), pl(f.pagos), pl(f.falta), (EST39[f.estado]||EST39["sin pago"])[0]]),
      foot:[["TOTAL","","",pl(F.reduce((a,f)=>a+f.aPagar,0)),pl(F.reduce((a,f)=>a+f.pagos,0)),pl(F.reduce((a,f)=>a+f.falta,0)),""]],
      columnStyles:{2:{halign:"right"},3:{halign:"right"},4:{halign:"right"},5:{halign:"right",fontStyle:"bold"}},
      didParseCell:d=>{ if (d.section==="foot" && d.column.index>=2) d.cell.styles.halign = "right"; if (d.section!=="body") return; const f = F[d.row.index]; d.cell.styles.fillColor = f.anticipo ? CF.ant : CF[(EST39[f.estado]||EST39["sin pago"])[1]]; } }));
    const P = (c.movimientos||[]).filter(m=>m.tipo==="pago");
    doc.autoTable(Object.assign({}, base, { startY:doc.lastAutoTable.finalY+14, head:[["Fecha","Pago","Importe","Total abonado a esa fecha"]],
      body:P.length ? P.map(m=>[fdd39(m.fecha), String(m.detalle).replace(/·/g,"-"), pl(m.monto), pl(c.pedido - m.queda)]) : [[{content:"Sin pagos registrados.",colSpan:4}]], columnStyles:{2:{halign:"right"},3:{halign:"right"}},
      didParseCell:d=>{ if (d.section==="body" && P.length) d.cell.styles.fillColor = CF.ok; } }));
    let yy = doc.lastAutoTable.finalY + 12; doc.setFont("helvetica","italic"); doc.setFontSize(8); doc.setTextColor(95,95,104);
    [c.regla].concat(c.avisos||[]).forEach(t=>{ const ln = doc.splitTextToSize(t, W-2*M); if (yy + ln.length*10 > H-30){ doc.addPage(); yy = 40; } doc.text(ln, M, yy); yy += ln.length*10 + 3; }); doc.setTextColor(0);
  });
  const n = doc.getNumberOfPages(); for (let i=1;i<=n;i++){ doc.setPage(i); doc.setFont("helvetica","normal"); doc.setFontSize(8); doc.setTextColor(120); doc.text("Hey Blackk - Grandes cuentas SS27", M, H-16); doc.text(`Página ${i} de ${n}`, W-M, H-16, {align:"right"}); }
  const nom = general ? "Grandes_cuentas_SS27" : "Estado_de_cuenta_SS27_" + String(cuentas[0].granCuenta).replace(/\W+/g,"_");
  guardar(`${nom}_${sello37()}.pdf`, doc.output("blob"));
}
/* ===================== 3.5 · Días flojos, fechas especiales, Panorama RRHH y borrado de fichajes =====================
   Regla del resumen: solo se muestra lo que tiene datos. Si una sección queda vacía, no aparece (ni título ni aviso).
   El Panorama RRHH es informativo: no sanciona ni descuenta nada, y solo lo ven jefes y administración (lo valida el servidor). */
const SEM = {rojo:["🔴","Atención","bad"], amarillo:["🟡","A seguir","warn"], verde:["🟢","Positivo","ok"]};
const fdm = f => fmtF(f).slice(0,5);

/* ---------- Días flojos (ventas por debajo del promedio de su mismo día de la semana) ---------- */
/* 3.9zz30 · Palermo: venta de cada día (cierres de caja, últimos 31 días) contra lo normal de ese día de la semana. En rojo, los días flojos. */
const norm30 = t => String(t||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().slice(0,3);
function cardFlojos30(C){
  const U = ((C && C.ultimos) || []).filter(d=>d && d.fecha && d.total>0); if (U.length < 5) return null;
  const DS = (C.diaSemana||[]), NOM = ["Domingo","Lunes","Martes","Miércoles","Jueves","Viernes","Sábado"];
  const prom = f => { const n = NOM[new Date(f+"T12:00:00").getDay()], d = DS.find(x=>norm30(x.nombre)===norm30(n)); return { nombre:n, p: d ? d.promedio : null }; };
  const L = U.map(d=>{ const q = prom(d.fecha), r = q.p ? d.total/q.p : null; return Object.assign({}, d, { dia:q.nombre, normal:q.p, flojo: r!=null && r < 0.8 && !d.feriado }); });
  const mx = Math.max(...L.map(d=>Math.max(d.total, d.normal||0))) || 1, fl = L.filter(d=>d.flojo);
  const peor = DS.length ? DS.slice().sort((a,b)=>a.promedio-b.promedio)[0] : null;
  const graf = el("div",{class:"fl30",role:"img","aria-label":`Venta diaria de Palermo, últimos ${L.length} días. ${fl.length} días flojos.`},
    L.map(d=>el("div",{class:"fl30-d"+(d.flojo?" bad":""),title:`${d.dia} ${fdm(d.fecha)}: ${money(d.total)}${d.normal?` · lo normal un ${d.dia.toLowerCase()}: ${money(d.normal)}`:""}${d.feriado?` · feriado (${d.feriado})`:""}`},
      el("div",{class:"fl30-b"}, el("i",{style:`height:${Math.max(2,Math.round(d.total*100/mx))}%`}), d.normal ? el("s",{style:`bottom:${Math.round(d.normal*100/mx)}%`}) : null),
      el("span",{class:"n",text:d.fecha.slice(8,10)}))));
  return el("div",{class:"card"}, el("h2",{text:"📉 Palermo · días flojos"}),
    el("p",{class:"lead",text: fl.length ? `${fl.length} ${fl.length===1?"día flojo":"días flojos"} en los últimos ${L.length} días${peor?` · el día más flojo de la semana es el ${peor.nombre.toLowerCase()}`:""}.` : `Sin días flojos en los últimos ${L.length} días.`}),
    graf,
    el("div",{class:"row",style:"gap:14px;font-size:12.5px"}, el("span",{}, el("i",{class:"dot38",style:"background:#DC2626"}), " Día flojo (menos del 80 % de lo normal)"), el("span",{}, el("i",{class:"dot38",style:"background:#94A3B8"}), " Día normal"), el("span",{}, "— lo normal para ese día")),
    fl.length ? el("div",{class:"row",style:"gap:6px;flex-wrap:wrap;margin-top:8px"}, fl.slice(-8).reverse().map(d=>el("span",{class:"pill bad",text:`${d.dia} ${fdm(d.fecha)} · ${moneyK(d.total)}`}))) : null);
}
function cardTopPal30(T){
  if (!T || !(T.lista||[]).length) return null;
  return el("div",{class:"card"}, el("h2",{text:"🏆 Palermo · top 10 de la semana"}),
    el("p",{class:"hint",text:`Contabilium · ${fmtF(T.desde)} al ${fmtF(T.hasta)}`}),
    el("ol",{class:"top5 prod38"}, T.lista.slice(0,10).map(x=>el("li",{}, el("b",{text:x.nombre||x.codigo}), ` · ${x.unidades} u`))));
}
function cardDiasFlojos(D){
  if (!D || !((D.flojos||[]).length || D.diaMasFlojo)) return null;
  const card = el("div",{class:"card dias-flojos"}, el("h2",{text:"📉 Días flojos y cómo traccionarlos"}));
  if ((D.flojos||[]).length) card.append(el("div",{class:"tablewrap"}, el("table",{class:"compact"},
    el("thead",{}, el("tr",{}, ...["Día","Vendido","Promedio de ese día","Diferencia"].map((x,i)=>el("th",{class:i?"n":null,text:x})))),
    el("tbody",{}, D.flojos.map(f=>el("tr",{}, el("td",{text:`${f.dia} ${fdm(f.fecha)}`}), el("td",{class:"n",text:moneyK(f.total)}), el("td",{class:"n",text:moneyK(f.promedioDia)}), el("td",{class:"n"}, el("span",{class:"pill bad",text:sign(f.deltaPct)}))))))));
  if (D.diaMasFlojo && D.diaMasFlojo.vsGeneralPct!=null && D.diaMasFlojo.vsGeneralPct<0) card.append(el("p",{class:"lead",text:`El ${D.diaMasFlojo.nombre} es el día más flojo: ${moneyK(D.diaMasFlojo.promedio)} de promedio, ${sign(D.diaMasFlojo.vsGeneralPct)} vs. el promedio de los días de apertura.`}));
  if ((D.acciones||[]).length) card.append(el("ol",{class:"acciones-lista"}, D.acciones.map(a=>el("li",{}, el("b",{text:a.titulo+". "}), a.detalle, a.meta ? el("span",{class:"hint",text:" "+a.meta}) : null))));
  card.append(el("p",{class:"hint",text:"Se compara cada día con el promedio de su mismo día de la semana en las últimas 8 semanas (solo días de apertura, sin feriados)."}));
  return card;
}

/* ---------- Fechas especiales que se vienen (aviso con 3 a 4 semanas) y plan por etapas ---------- */
function cardFechasEspeciales(L){
  if (!(L||[]).length) return null;
  const card = el("div",{class:"card fechas-esp"}, el("h2",{text:"📅 Fechas especiales que se vienen"}));
  L.forEach((f,i)=>{
    const cuando = f.faltan<=0 ? "¡Es hoy!" : f.faltan===1 ? "Mañana" : `En ${f.faltan} días`;
    const rango = f.hasta && f.hasta!==f.fecha ? `${fdm(f.fecha)} al ${fdm(f.hasta)}` : fdm(f.fecha);
    const actual = {tres_cuatro:0, dos:1, previa:2, dia:3}[f.etapa];
    card.append(el("details",{class:"fecha-esp",open:i===0},
      el("summary",{}, el("b",{text:f.nombre}), " ", el("span",{class:"pill "+(f.faltan<=7?"warn":""),text:`${rango} · ${cuando}`}), f.aConfirmar ? el("span",{class:"pill",text:"fecha a confirmar"}) : null),
      el("div",{class:"notice ok",text:"👉 Ahora: "+f.accionAhora}),
      el("ol",{class:"etapas"}, (f.etapas||[]).map((e,k)=>el("li",{class:k===actual?"actual":k<actual?"pasada":null}, el("b",{text:e.cuando+": "}), e.que))),
      f.refuerzoLocal ? el("p",{class:"hint",text:"🏬 "+f.refuerzoLocal}) : null));
  });
  return card;
}

/* ---------- Tarjeta de RRHH en el resumen (KPIs): rojas primero, positivas al final ---------- */
function cardRRHHResumen(R){
  if (!R || !(R.alertas||[]).length) return null;
  const card = el("div",{class:"card rrhh-res"}, el("div",{class:"row"}, el("h2",{style:"margin:0",text:"👥 Panorama RRHH"}), el("span",{class:"spacer"}),
    el("span",{class:"hint",text:`${fdm(R.periodo.desde)} al ${fdm(R.periodo.hasta)}`}),
    el("button",{class:"btn sm",type:"button",text:"Ver panel",onclick:()=>{ location.hash="#/ingresos/rrhh"; }})));
  card.append(listaAlertas(R.alertas.slice(0,8), false));
  if ((R.ranking||[]).length) card.append(el("p",{class:"hint",text:"🏆 Más cumplidores: "+R.ranking.map(r=>`${r.puesto}. ${r.nombre}${r.cumplimiento!=null?" ("+r.cumplimiento+" %)":""}`).join(" · ")}));
  card.append(el("p",{class:"hint",text:"Informativo: la app no sanciona ni descuenta nada. Solo lo ven jefes y administración."}));
  return card;
}
function listaAlertas(A, conPeriodo){
  return el("ul",{class:"alertas-rrhh"}, A.map(a=>{ const [ic,txt,c] = SEM[a.nivel]||SEM.amarillo;
    return el("li",{class:"al-"+a.nivel}, el("span",{class:"sem",title:txt,"aria-label":txt,text:ic}),
      el("div",{}, el("b",{text:a.nombre}), a.sucursal ? el("span",{class:"hint",text:" · "+a.sucursal}) : null, el("div",{text:a.titulo}),
        a.detalle ? el("div",{class:"hint",text:a.detalle}) : null,
        conPeriodo && a.periodo ? el("div",{class:"hint",text:`Período: ${fdm(a.periodo.desde)} al ${fdm(a.periodo.hasta)}`}) : null)); }));
}

/* ---------- Panel «Panorama RRHH» (pestaña de Fichaje y horas, solo jefes) ---------- */
const RRHH_F = { sucursal:"", uid:"", per:"30", desde:"", hasta:"" };
let RRHH_PERS = null;   // lista de personas del primer cálculo, para el filtro
async function vPanoramaRRHH(body){
  const hoyS = hoy(), iso = d => d.toISOString().slice(0,10);
  const rango = () => { const t = new Date(hoyS+"T12:00:00");
    if (RRHH_F.per==="mes") return {desde:hoyS.slice(0,8)+"01", hasta:hoyS};
    if (RRHH_F.per==="mesant"){ const a = new Date(t.getFullYear(), t.getMonth()-1, 1, 12), b = new Date(t.getFullYear(), t.getMonth(), 0, 12); return {desde:iso(a), hasta:iso(b)}; }
    if (RRHH_F.per==="otro") return {desde:RRHH_F.desde, hasta:RRHH_F.hasta};
    return {}; };
  const res = el("div",{class:"stack"});
  const fsuc = el("select",{"aria-label":"Sucursal"}, el("option",{value:"",text:"Todas"}));
  const femp = el("select",{"aria-label":"Empleado"}, el("option",{value:"",text:"Todo el equipo"}));
  const fper = el("select",{"aria-label":"Período"}, ...[["30","Últimos 30 días"],["mes","Este mes"],["mesant","Mes anterior"],["otro","Elegir fechas"]].map(([v,t])=>el("option",{value:v,text:t,selected:RRHH_F.per===v})));
  const fd = el("input",{type:"date",value:RRHH_F.desde,"aria-label":"Desde"}), fh = el("input",{type:"date",value:RRHH_F.hasta,"aria-label":"Hasta"});
  const fechas = el("span",{class:"row",hidden:RRHH_F.per!=="otro"}, el("label",{class:"f inline"},"Desde",fd), el("label",{class:"f inline"},"Hasta",fh));
  const cargar = async ()=>{
    Object.assign(RRHH_F, {sucursal:fsuc.value, uid:femp.value, per:fper.value, desde:fd.value, hasta:fh.value}); fechas.hidden = fper.value!=="otro";
    if (fper.value==="otro" && !(fd.value && fh.value)) return;
    res.textContent=""; res.append(el("div",{class:"card empty"}, el("span",{class:"spin"})," Analizando fichajes y horarios…"));
    let P; try{ P = await apiS("panoramaRRHH", Object.assign({sucursal:RRHH_F.sucursal||null, uid:RRHH_F.uid||null}, rango())); }
    catch(e){ res.textContent=""; return res.append(el("div",{class:"card notice bad",text:msgErr(e)})); }
    if (fsuc.options.length===1) (P.sucursales||[]).forEach(s=>fsuc.append(el("option",{value:s,text:s,selected:RRHH_F.sucursal===s})));
    if (!RRHH_PERS && !RRHH_F.uid && !RRHH_F.sucursal) RRHH_PERS = P.resumen.map(r=>({uid:r.uid, nombre:r.nombre}));
    if (femp.options.length===1 && RRHH_PERS) RRHH_PERS.forEach(p=>femp.append(el("option",{value:p.uid,text:p.nombre,selected:RRHH_F.uid===p.uid})));
    pintarPanorama(res, P, cargar);
  };
  [fsuc, femp, fper, fd, fh].forEach(x=>x.onchange = cargar);
  body.append(el("div",{class:"card"}, el("div",{class:"row filtros"}, el("label",{class:"f inline"},"Sucursal",fsuc), el("label",{class:"f inline"},"Empleado",femp), el("label",{class:"f inline"},"Período",fper), fechas)), res);
  cargar();
}
function pintarPanorama(res, P, recargar){
  res.textContent="";
  const per = `${fmtF(P.periodo.desde)} al ${fmtF(P.periodo.hasta)}`, c = P.cuenta||{};
  const top = el("div",{class:"card"}, el("div",{class:"row"}, el("h2",{style:"margin:0",text:"👥 Panorama RRHH"}), el("span",{class:"hint",text:per}), el("span",{class:"spacer"}),
    ...["rojo","amarillo","verde"].filter(n=>c[n]).map(n=>el("span",{class:"pill "+SEM[n][2],text:`${SEM[n][0]} ${c[n]} ${n==="verde"?(c[n]===1?"positiva":"positivas"):(c[n]===1?"alerta":"alertas")}`}))));
  const voz = el("button",{class:"btn sm",type:"button",text:"🔊 Escuchar las 3 más importantes",onclick:()=>{
    const t = P.alertas.filter(a=>a.nivel!=="verde").slice(0,3).map(a=>`${a.nombre}: ${a.titulo.charAt(0).toLowerCase()+a.titulo.slice(1)}.`);
    const pos = P.alertas.find(a=>a.nivel==="verde"); if (pos && t.length<3) t.push(`Para destacar: ${pos.nombre}, ${pos.titulo.charAt(0).toLowerCase()+pos.titulo.slice(1)}.`);
    if (!VOZ.hablar("Panorama de recursos humanos. "+t.join(" "))) toast("Este navegador no tiene voz."); }});
  if (P.alertas.length && VOZ.soporta()) top.append(voz, selVelocidad());
  top.append(el("p",{class:"hint",text:"Informativo: la app no sanciona ni descuenta nada. Las faltas descuentan feriados"+(vacOK()?" y vacaciones aprobadas":"")+", y no cuentan los registros borrados por administración. Antes de sacar conclusiones, conversalo con la persona."}));
  res.append(top);
  const at = P.alertas.filter(a=>a.nivel!=="verde"), po = P.alertas.filter(a=>a.nivel==="verde");
  if (at.length) res.append(el("div",{class:"card"}, el("h3",{text:"Para atender"}), listaAlertas(at, true)));
  if (po.length) res.append(el("div",{class:"card"}, el("h3",{text:"Para destacar"}), listaAlertas(po, true)));
  if ((P.ranking||[]).length) res.append(el("div",{class:"card"}, el("h3",{text:"🏆 Ranking de cumplimiento"}), el("ol",{class:"ranking"}, P.ranking.map(r=>el("li",{}, el("b",{text:r.nombre}), el("span",{class:"hint",text:` · ${r.sucursal}${r.cumplimiento!=null?" · "+r.cumplimiento+" % de las horas":""}${r.asistencia!=null?" · asistencia "+r.asistencia+" %":""}`}))))));
  if ((P.resumen||[]).length){
    const v = x => x==null ? "" : String(x);
    const tb = el("tbody",{}, P.resumen.map(r=>el("tr",{}, el("td",{text:r.nombre}), el("td",{text:r.sucursal}),
      el("td",{class:"n",text: r.horas ? hm(r.horas)+(r.esperado?" / "+hm(r.esperado):"") : ""}), el("td",{class:"n",text:r.cumplimiento!=null?r.cumplimiento+" %":""}),
      el("td",{class:"n",text:r.faltas||""}), el("td",{class:"n",text:(r.tardanzas+r.salidasAnticipadas)||""}), el("td",{class:"n",text:r.incompletos||""}),
      vacOK() ? el("td",{class:"n",text:r.vacacionesTomadas||""}) : null, vacOK() ? el("td",{class:"n",text:v(r.saldoVacaciones)}) : null)));
    res.append(el("div",{class:"card"}, el("h3",{text:"Resumen por persona"}), el("div",{class:"tablewrap"}, el("table",{class:"compact"},
      el("thead",{}, el("tr",{}, ...["Persona","Sucursal","Horas / pactadas","Cumplimiento","Faltas","Tardanzas","Incompletos"].concat(vacOK()?["Vacaciones tomadas","Saldo de vacaciones"]:[]).map((x,i)=>el("th",{class:i>1?"n":null,text:x})))), tb)),
      el("p",{class:"hint",text:"La contratación de cada persona (días, horario y carga horaria)"+(vacOK()?" y los días de vacaciones por año":"")+" se cargan en Personal → «Contratación»."})));
  }
  res.append(editorUmbrales(P.umbrales, recargar));
}
function editorUmbrales(U, recargar){
  const campos = [["tolerancia","Tolerancia de llegada / salida (min)"],["faltasAmarillo","Faltas para 🟡"],["faltasRojo","Faltas para 🔴"],["tardanzasAmarillo","Tardanzas para 🟡"],["tardanzasRojo","Tardanzas para 🔴"],
    ["incompletosAmarillo","Fichajes incompletos para 🟡"],["incompletosRojo","Fichajes incompletos para 🔴"],["cumplimientoAmarillo","Cumplimiento de horas por debajo de (%) → 🟡"],["cumplimientoRojo","Cumplimiento por debajo de (%) → 🔴"],
    ["extraPct","Horas extra por encima de (%) → 🟡"],["jornadaMaxHoras","Jornada larga: más de (h)"],["ubicacionAmarillo","Rechazos de ubicación / manuales para 🟡"],["ubicacionRojo","Rechazos de ubicación / manuales para 🔴"],["rachaDias","Racha destacada desde (días)"]];
  const ins = {}; const grid = el("div",{class:"grid2"}, campos.map(([k,t])=>{ ins[k] = el("input",{type:"number",min:"0",value:U[k]}); return el("label",{class:"f"},t,ins[k]); }));
  const b = el("button",{class:"btn primary",type:"button",text:"Guardar umbrales"});
  b.onclick = async ()=>{ spinBtn(b,"Guardando…"); const u={}; for (const k in ins) u[k]=ins[k].value;
    try{ await apiS("setUmbralesRRHH", u); toast("✅ Umbrales guardados"); recargar(); }catch(e){ unspin(b); toast(msgErr(e)); } };
  return el("details",{class:"card"}, el("summary",{text:"⚙️ Umbrales de las alertas (editables)"}), grid, b);
}

/* ---------- Borrado de fichajes (solo administración) ---------- */
async function vBorradoFich(body){
  if (!(S.user && S.user.rol==="admin")) return body.append(el("div",{class:"card notice bad",text:"Solo la administración puede borrar registros del personal."}));
  body.append(el("div",{class:"card empty"}, el("span",{class:"spin"})," Cargando personal…"));
  let L; try{ L = await apiS("listarPersonal"); }catch(e){ body.textContent=""; return body.append(el("div",{class:"card notice bad",text:msgErr(e)})); }
  body.textContent="";
  L.sort((a,b)=>(a.estado==="activo"?0:1)-(b.estado==="activo"?0:1) || a.nombre.localeCompare(b.nombre));
  const emp = el("select",{"aria-label":"Empleado"}, el("option",{value:"",text:"Elegí el empleado…"}), ...L.map(u=>el("option",{value:u.id,text:u.nombre+" ("+u.legajo+")"+(u.estado!=="activo"?" · dado de baja":"")})));
  const todos = el("input",{type:"checkbox"}), d1 = el("input",{type:"date","aria-label":"Desde"}), d2 = el("input",{type:"date","aria-label":"Hasta"});
  const rango = el("div",{class:"grid2"}, el("label",{class:"f"},"Desde (opcional)",d1), el("label",{class:"f"},"Hasta (opcional)",d2));
  const prev = el("div",{class:"previa",role:"status","aria-live":"polite"});
  const bCalc = el("button",{class:"btn",type:"button",text:"🔎 Ver cuántos registros se borran"});
  const crit = () => ({uid:emp.value, todos:todos.checked, desde:todos.checked?null:(d1.value||null), hasta:todos.checked?null:(d2.value||null)});
  const invalidar = () => { prev.textContent=""; };
  [emp, d1, d2].forEach(x=>x.onchange = invalidar);
  todos.onchange = ()=>{ rango.hidden = todos.checked; invalidar(); };
  bCalc.onclick = async ()=>{
    const c = crit(); if (!c.uid) return toast("Elegí el empleado.");
    if (!c.todos && !c.desde && !c.hasta) return toast("Elegí un rango de fechas o marcá «todos los registros».");
    spinBtn(bCalc,"Contando…"); let r;
    try{ r = await apiS("previaBorrado", c); }catch(e){ unspin(bCalc); return toast(msgErr(e)); }
    unspin(bCalc); prev.textContent="";
    const n = r.fichajes + r.solicitudes + (r.vacaciones||0) + (r.novedades||0);
    const quitar = el("input",{type:"checkbox"});
    if (!n){ prev.append(el("div",{class:"notice ok",text:`${r.nombre} no tiene registros ${r.rango==="todos los registros"?"":r.rango}. No hay nada para borrar.`})); if (!r.quitable) return; }
    const conf = el("input",{type:"text",autocomplete:"off",placeholder:"Escribí BORRAR","aria-label":"Escribí BORRAR para confirmar"});
    const bBorrar = el("button",{class:"btn danger",type:"button",text:n?`🗑️ Borrar ${n} registro${n===1?"":"s"} definitivamente`:"🗑️ Quitar a la persona",disabled:true});
    conf.oninput = ()=>{ bBorrar.disabled = conf.value.trim().toUpperCase()!=="BORRAR"; };
    bBorrar.onclick = async ()=>{
      if (!n && !quitar.checked) return toast("No hay registros: marcá «Quitar también a la persona» si querés sacarla de Personal.");
      if (!(await confirmar(`Vas a borrar ${n} registro${n===1?"":"s"} de ${r.nombre} (${r.rango})${quitar.checked?" y quitarla de Personal":""}. No se puede deshacer. ¿Seguís?`, "Sí, borrar", true))) return;
      spinBtn(bBorrar,"Borrando…");
      try{ const x = await apiS("borrarFichajes", Object.assign(crit(), {confirmacion:conf.value, esperado:r.fichajes, quitarPersona: quitar.checked}));
        toast(`✅ Borrado todo lo de ${x.nombre}`);
        prev.textContent=""; prev.append(el("div",{class:"notice ok",text:`✅ Listo: se borraron ${x.fichajes} fichaje(s), ${x.solicitudes} solicitud(es), ${vacOK()?(x.vacaciones||0)+" pedido(s) de vacaciones y ":""}${x.novedades||0} novedad(es); ${x.fotos} foto(s) fueron a la papelera${x.quitada?". La persona ya no figura en Personal":""}. Quedó registrado en el Historial.`}));
        if (x.quitada){ const o = [...emp.options].find(z=>z.value===r.uid); if (o) o.remove(); }
      }catch(e){ unspin(bBorrar); toast(msgErr(e)); }
    };
    prev.append(el("div",{class:"notice bad"},
      el("b",{text: n ? `Se van a borrar ${n} registro${n===1?"":"s"} de ${r.nombre}${r.estado!=="activo"?" (dado de baja)":""}:` : `Podés quitar a ${r.nombre} de Personal:`}),
      el("ul",{}, r.fichajes ? el("li",{text:`${r.fichajes} fichaje${r.fichajes===1?"":"s"}${r.primero?` (del ${fmtF(r.primero)} al ${fmtF(r.ultimo)})`:""}`}) : null,
        r.solicitudes ? el("li",{text:`${r.solicitudes} solicitud${r.solicitudes===1?"":"es"} de fichaje manual o corrección`}) : null,
        r.vacaciones && vacOK() ? el("li",{text:`${r.vacaciones} pedido${r.vacaciones===1?"":"s"} de vacaciones`}) : null,
        r.novedades ? el("li",{text:`${r.novedades} novedad${r.novedades===1?"":"es"} de RR. HH.`}) : null,
        r.fotos ? el("li",{text:`${r.fotos} foto${r.fotos===1?"":"s"} (van a la papelera de Drive)`}) : null),
      r.quitable ? el("label",{class:"check"}, quitar, " Quitar también a la persona de Personal (no aparece más en ninguna lista)") : null,
      el("p",{style:"margin:6px 0",text:"Esta acción no se puede deshacer. Para confirmar escribí BORRAR y te vamos a pedir tu PIN."}),
      el("div",{class:"row"}, conf, bBorrar)));
    setTimeout(()=>conf.focus(),60);
  };
  body.append(el("div",{class:"card"}, el("h2",{text:"🗑️ Borrar registros del personal"}),
    el("p",{class:"lead",text:"Solo administración. Borra TODO lo de la persona elegida: fichajes, fotos, solicitudes de fichaje manual o corrección"+(vacOK()?", pedidos de vacaciones":"")+" y novedades de RR. HH. Sirve para limpiar registros de prueba o de personas que ya no están."}),
    el("label",{class:"f"},"Empleado (incluye dados de baja)",emp),
    el("label",{class:"check"}, todos, " Todos los registros de ese empleado"), rango, bCalc, prev,
    el("p",{class:"hint",text:"En el Historial queda quién borró, cuándo, de qué empleado y cuántos registros. Los datos borrados no se guardan en ningún lado. Para borrar un solo registro, abrilo en «Fichadas» y tocá «Borrar este registro»."})));
}
/** Botón para borrar un registro individual (detalle de la fichada, solo administración). */
function botonBorrarRegistro(x, recargar){
  if (!(S.user && S.user.rol==="admin")) return null;
  return el("button",{class:"btn sm danger",type:"button",text:"🗑️ Borrar este registro",onclick:async e=>{ e.stopPropagation();
    if (!(await confirmar(`¿Borrar definitivamente la ${x.tipo} de ${x.nombre} del ${fmtF(x.fecha)}${x.hora?" a las "+x.hora:""}? No se puede deshacer (queda constancia en el Historial).`, "Borrar", true))) return;
    try{ await apiS("borrarFichaje", x.id); toast("✅ Registro borrado"); S.openRow=null; recargar(); }catch(err){ toast(msgErr(err)); } }});
}
/* ===================== 3.6 · Clientes y pedidos · Producción · Permisos de jefes =====================
   Los datos salen de la planilla «Control ingreso Nueva temporada 27» (la app solo la lee). Cada sección la ve solo el jefe que
   la tiene habilitada: el servidor no envía los datos sin permiso. Regla: lo que no tiene datos no se muestra. */
const SEM36 = {completo:["🟢","Completo","ok"], parcial:["🟡","Parcial","warn"], pendiente:["⚪","Pendiente",""], atrasado:["🔴","Atrasado","bad"]};
const u36 = n => (Math.round(n||0)).toLocaleString("es-AR")+" u";
const tsTxt = iso => iso ? fechaHora(iso) : "";

/* Barra de audio de una sección: Escuchar resumen · Pausar/Reanudar · Detener (voz femenina). */
function barraSeccion(texto, titulo){
  if (!texto) return null;
  const box = el("section",{class:"card audio","aria-label":"Resumen hablado"});
  const estado = el("span",{class:"hint estado"}), txt = el("p",{class:"audio-txt",hidden:true,text:texto});
  const bPausa = el("button",{class:"btn",type:"button",text:"⏸️ Pausar",disabled:true,onclick:()=>{ if (VOZ.pausado()){ VOZ.reanudar(); bPausa.textContent="⏸️ Pausar"; } else { VOZ.pausar(); bPausa.textContent="▶️ Reanudar"; } }});
  VOZ.onEstado = on => { box.classList.toggle("hablando", on); bPausa.disabled = !on; if (!on) bPausa.textContent="⏸️ Pausar"; estado.textContent = on ? "🔊 Leyendo…" : ""; };
  box.append(el("h3",{},icono("audio",20)," Resumen hablado · "+titulo),
    el("div",{class:"row"},
      el("button",{class:"btn primary",type:"button",text:"🔊 Escuchar resumen","data-audio":"seccion",onclick:()=>{ txt.hidden=false; if (!VOZ.soporta()){ estado.textContent="Este navegador no tiene voz: el texto queda visible."; return; } VOZ.hablar(texto); }}),
      bPausa, el("button",{class:"btn danger",type:"button",text:"⏹️ Detener",onclick:()=>VOZ.detener()})),
    selVelocidad(), estado, txt);
  return box;
}
/* Fila con la última actualización de cada planilla y el botón «Actualizar datos» (relee las dos). */
function filaActualizacion(D, recargar){
  const items = [];
  if (D.sync && D.sync.ts) items.push(el("span",{class:"pill "+(D.sync.ok?"":"bad"),text:`📗 Control ingreso: ${tsTxt(D.sync.ts)}${D.sync.ok?"":" · error: "+D.sync.error}`}));
  if (D.cierreSync && D.cierreSync.ts) items.push(el("span",{class:"pill "+(D.cierreSync.ok?"":"bad"),text:`📘 Ventas Palermo: ${tsTxt(D.cierreSync.ts)}${D.cierreSync.ok?"":" · error"}`}));
  const b = el("button",{class:"btn sm",type:"button",text:"🔄 Actualizar datos"});
  b.onclick = async ()=>{ spinBtn(b,"Leyendo las planillas…");
    try{ const r = await apiS("actualizarPlanillas"), mal = r.filter(x=>!x.ok); toast(mal.length ? `⚠️ ${mal.length} fuente(s) con problema: ${mal.map(x=>x.planilla.replace(/\.xlsx$/,"")).join(", ")} · el detalle está en «Estado de los datos»` : "✅ Todo al día"); recargar(); }   // 3.9zz8 · toast corto
    catch(e){ unspin(b); toast(msgErr(e)); } };
  return el("div",{}, el("div",{class:"card row act36"}, ...items, el("span",{class:"spacer"}), D.todo ? botonTodo(recargar) : null, b), D.act ? estadoDatos(D.act) : null);
}
/* 3.9zz10 · «⚡ Actualizar TODO» — solo lo ve María (el servidor manda D.todo solo para ella y además rechaza a cualquier otro usuario).
   Corre la actualización completa (planillas, Contabilium, Templete, cuenta corriente, hoja Stock, cobranzas y verificación) en segundo plano. */
let TODO_T = null;
function botonTodo(recargar){
  const b = el("button",{class:"btn sm primary",type:"button",text:"⚡ Actualizar TODO"});
  const seguir = (desde)=>{ clearInterval(TODO_T); const t0 = Date.now(); b.disabled = true; b.textContent = "⏳ Actualizando todo…";
    TODO_T = setInterval(async ()=>{ if (Date.now()-t0 > 16*60000){ clearInterval(TODO_T); TODO_T = null; b.disabled = false; b.textContent = "⚡ Actualizar TODO"; toast("La actualización completa sigue sin confirmar: mirá «Estado de los datos» en un rato."); return; }
      try{ const e = await apiS("actualizarTodoEstado");
        if (!e.enCurso){ clearInterval(TODO_T); TODO_T = null; const F = (e.act&&e.act.fuentes)||[], mal = F.filter(f=>!f.ok);
          toast(mal.length ? `⚠️ Actualización completa terminada: ${mal.length} fuente(s) con problema (detalle en «Estado de los datos»)` : "✅ Actualización completa terminada: todo al día"); try{ recargar(); }catch(x){} } }catch(x){} }, 30000); };
  b.onclick = async ()=>{ spinBtn(b,"Iniciando…");
    try{ const r = await apiS("actualizarTodo"); unspin(b); toast(r.enCurso ? "Ya hay una actualización completa en marcha: te aviso cuando termine." : "⚡ Actualización completa en marcha (6–8 min). Podés seguir usando la app: te aviso al terminar."); seguir(r.desde); }
    catch(e){ unspin(b); toast(msgErr(e)); } };
  if (TODO_T){ b.disabled = true; b.textContent = "⏳ Actualizando todo…"; }
  return b;
}
/** 3.9zz8 · «Estado de los datos»: semáforo por fuente de la última actualización (incluye pasos salteados por tiempo). */
function estadoDatos(A){
  const F = A.fuentes||[], mal = F.filter(f=>!f.ok), om = F.filter(f=>f.om), X = A.extra||{};
  const res = mal.length ? `⚠️ ${mal.length} con problema` : om.length ? `🕒 ${om.length} quedó para la próxima` : "✅ todo al día";
  const fila = f => el("tr",{}, el("td",{text:(f.ok?(f.om?"🕒":"✅"):"⚠️")+" "+f.p.replace(/\.xlsx$/,"")}), el("td",{class:"n",text:f.seg!=null?f.seg+" s":""}), el("td",{text: f.err || f.nota || (f.mod?"archivo del "+fechaHora(f.mod):"")}));
  const extra = [X.planillaMaria?`Planilla de María leída (versión del ${fechaHora(X.planillaMaria)})`:null, X.verificacion?`Verificación con Stock: ${fechaHora(X.verificacion.ts)}${X.verificacion.incompleta?" (ventas todavía sumándose)":""}`:null, X.aCuenta?`Lista de cobros «a cuenta» de Contabilium: ${fechaHora(X.aCuenta)}${(Date.now()-new Date(X.aCuenta).getTime())>864e5?" — vieja: los saldos «a cuenta» no se descuentan hasta que se vuelva a leer":""}`:null].filter(Boolean);
  return el("details",{class:"card mas39"}, el("summary",{text:`📡 Estado de los datos · ${A.boton?"actualización manual":"actualización automática"} del ${fechaHora(A.ts)}${A.total?` (${A.total} s)`:""} · ${res}`}),
    el("div",{class:"tablewrap"}, el("table",{class:"compact"}, el("tbody",{}, F.map(fila)))),
    extra.length ? el("ul",{class:"hint"}, extra.map(x=>el("li",{text:x}))) : null);
}
const hk = (k,v,s,cls) => el("div",{class:"hk"+(cls?" "+cls:"")}, el("span",{class:"k",text:k}), el("b",{text:v}), s?el("span",{class:"hint",text:s}):null);

/* ---------------- 3.7 · Regla de diseño: en pantalla solo indicadores, gráficos simples y Top 5. El detalle va en Excel y PDF. ---------------- */
const nh = s => String(s||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();
/** Botones «Descargar Excel» y «Descargar PDF» de una sección (el servidor valida el permiso y arma el detalle completo). */
function botonesDescarga(tipo, etiqueta, extra){
  const bx = el("button",{class:"btn sm",type:"button",text:"⬇️ Descargar Excel"}), bp = el("button",{class:"btn sm",type:"button",text:"⬇️ Descargar PDF"});
  const ir = async (b, fmt)=>{ spinBtn(b, fmt==="xlsx"?"Armando el Excel…":"Armando el PDF…");
    try{ const D = await apiS("descargaControl", tipo, extra||""); await (fmt==="xlsx" ? exportarXLSX37(D) : exportarPDF37(D)); }
    catch(e){ toast(e && e.message==="load" ? "No se pudo cargar el generador de archivos. Revisá internet y probá de nuevo." : msgErr(e)); }
    unspin(b); };
  bx.onclick = ()=>ir(bx,"xlsx"); bp.onclick = ()=>ir(bp,"pdf");
  return el("div",{class:"row descargas37"}, el("span",{class:"hint",text:"Detalle completo"+(etiqueta?" · "+etiqueta:"")+":"}), bx, bp);
}
const sello37 = () => { const d = new Date(), p = n => String(n).padStart(2,"0"); return `${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}_${p(d.getHours())}${p(d.getMinutes())}`; };
const pieAct37 = D => `Planilla actualizada: ${D.actualizado?fechaHora(D.actualizado):"—"}${D.modificado?" · última edición de la planilla: "+fechaHora(D.modificado):""} · generado ${fechaHora(D.generado||new Date().toISOString())} por ${D.por||""}`;
/* 3.9w · Descargas directas (Excel y PDF) armadas en el navegador: no usan Drive, no piden permisos y se abren en cualquier computadora.
   Excel: encabezados fijos, filtros, formato de dinero/decimales, fila TOTAL con fórmulas SUBTOTAL (respetan el filtro) e impresión ajustada al ancho.
   PDF: A4 horizontal, título y fecha en cada página, tabla ajustada al ancho (letra según cantidad de columnas; si son muchas, se parten
   en páginas repitiendo la primera columna), fila de totales y «Página X de Y». */
const RE_SUMA37 = /CANT|UNID|TOTAL|PEDID|PENDIENT|STOCK|MONTO|IMPORTE|LLEV|SEPAR|INGRES|FALTA|SALDO|VALOR|VENT|FACTUR|COBR|PAG|DEB|HORAS|DIAS|DÍAS|INCOMPL|SIN FICHAJE|^\$|\(\$\)|\(U\)|\(H\)/i;
const RE_NOSUMA37 = /PRECIO|%|PROMEDIO|TALLE|FECHA|CÓDIGO|CODIGO|SKU|OT\b|N°|NRO|AÑO|MES\b|SEMANA|DNI|CUIT|TEL/i;
function totales37(h){
  if (Array.isArray(h.totales)) return h.totales;
  if (h.totales === false || h.filas.length < 2) return [];
  return h.columnas.map((c,j)=>j).filter(j=>{ if (!j) return false; const c=String(h.columnas[j]||"");
    if (RE_NOSUMA37.test(c) || !( (h.dinero||[]).includes(j) || RE_SUMA37.test(c) )) return false;
    let n=0; for (const f of h.filas){ const v=f[j]; if (v==null || v==="") continue; if (typeof v!=="number") return false; n++; } return n>0; });
}
const colL37 = n => { let s=""; n++; while(n){ const m=(n-1)%26; s=String.fromCharCode(65+m)+s; n=Math.floor((n-1)/26); } return s; };
async function exportarXLSX37(D){
  await loadLibs("xlsx");
  const wb = new ExcelJS.Workbook(); wb.creator="Hey Blackk"; wb.created=new Date(); wb.title = D.titulo;
  D.hojas.forEach(h=>{
    const nc = Math.max(1, h.columnas.length), tots = totales37(h), fr = 5, lr = 4 + h.filas.length;
    const ws = wb.addWorksheet(String(h.nombre).replace(/[\\\/\?\*\[\]:]/g," ").slice(0,31), {views:[{state:"frozen", ySplit:4}],
      pageSetup:{orientation: nc>6 ? "landscape" : "portrait", paperSize:9, fitToPage:true, fitToWidth:1, fitToHeight:0, printTitlesRow:"4:4", margins:{left:0.4,right:0.4,top:0.5,bottom:0.5,header:0.2,footer:0.2}},
      headerFooter:{oddFooter:"&L&8Hey Blackk · "+String(D.titulo).replace(/&/g,"y")+"&R&8Página &P de &N"}});
    ws.getCell("A1").value = "Hey Blackk · "+D.titulo+" · "+h.nombre; ws.getCell("A1").font={bold:true,size:14};
    ws.getCell("A2").value = pieAct37(D); ws.getCell("A2").font={size:10,color:{argb:"FF5F5F68"}};
    if (D.aviso){ ws.getCell("A3").value = "⚠️ "+D.aviso; ws.getCell("A3").font={bold:true,size:10,color:{argb:"FFB91C1C"}}; }   // 3.9zw · el aviso de datos viejos/incompletos viaja en el archivo
    const hr = ws.getRow(4); hr.values = h.columnas; hr.height = 32;
    hr.eachCell(c=>{ c.font={bold:true,color:{argb:"FFFFFFFF"},size:10}; c.fill=fill("FF111113"); c.alignment={vertical:"middle",horizontal:"center",wrapText:true}; });
    h.filas.forEach((f,i)=>{ const r = ws.getRow(fr+i); r.values = f;
      (h.dinero||[]).forEach(j=>{ const c=r.getCell(j+1); if (typeof c.value==="number") c.numFmt='"$" #,##0'; });
      Object.keys(h.formatos||{}).forEach(j=>{ const c=r.getCell(Number(j)+1); if (typeof c.value==="number") c.numFmt=h.formatos[j]; });
      for (let k=1;k<=nc;k++) r.getCell(k).border={bottom:{style:"thin",color:{argb:"FFE0E0E6"}}}; });
    if (tots.length){ const r = ws.getRow(lr+1); r.getCell(1).value = "TOTAL";
      tots.forEach(j=>{ const L=colL37(j), res=h.filas.reduce((a,f)=>a+(typeof f[j]==="number"?f[j]:0),0), c=r.getCell(j+1);
        c.value = {formula:`SUBTOTAL(9,${L}${fr}:${L}${lr})`, result: Math.round(res*100)/100};
        c.numFmt = (h.dinero||[]).includes(j) ? '"$" #,##0' : ((h.formatos||{})[j] || "#,##0.##"); });
      for (let k=1;k<=nc;k++){ const c=r.getCell(k); c.font={bold:true}; c.fill=fill("FFF1F1F4"); c.border={top:{style:"medium",color:{argb:"FF111113"}}}; } }
    h.columnas.forEach((c,i)=>{ const largo = Math.max(String(c).length, ...h.filas.slice(0,300).map(f=>String(f[i]??"").length)); ws.getColumn(i+1).width = Math.min(48, Math.max(9, largo+2));
      if (largo > 46) ws.getColumn(i+1).alignment = {wrapText:true, vertical:"top"}; });
    if (h.filas.length) ws.autoFilter = {from:{row:4,column:1}, to:{row:lr, column:nc}};
    if (!h.filas.length) ws.getCell("A5").value = "Sin datos para este período.";
  });
  const buf = await wb.xlsx.writeBuffer();
  guardar(`${D.archivo}_${sello37()}.xlsx`, new Blob([buf],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"}));
}
async function exportarPDF37(D){
  await loadLibs("pdf");
  const { jsPDF } = window.jspdf, doc = new jsPDF({orientation:"landscape", unit:"pt", format:"a4"});
  const W = doc.internal.pageSize.getWidth(), H = doc.internal.pageSize.getHeight();
  const plata = v => typeof v==="number" ? "$ "+Math.round(v).toLocaleString("es-AR") : v;
  const num = (v,j,h) => (h.dinero||[]).includes(j) ? plata(v) : typeof v==="number" ? (Number.isInteger(v) ? v.toLocaleString("es-AR") : v.toLocaleString("es-AR",{maximumFractionDigits:2})) : (v==null?"":String(v));
  let titulo = "";
  D.hojas.forEach((h,n)=>{
    if (n) doc.addPage();
    titulo = "Hey Blackk · "+D.titulo+" · "+h.nombre+(D.aviso?"  ⚠️ "+String(D.aviso).slice(0,140):"");
    const nc = Math.max(1,h.columnas.length), fs = nc>18 ? 6.5 : nc>14 ? 6.8 : nc>10 ? 7.2 : nc>6 ? 8 : 9, tots = totales37(h);
    const foot = tots.length ? [h.columnas.map((c,j)=> !j ? "TOTAL" : tots.includes(j) ? num(h.filas.reduce((a,f)=>a+(typeof f[j]==="number"?f[j]:0),0), j, h) : "")] : undefined;
    const body = h.filas.length ? h.filas.map(f=>h.columnas.map((c,j)=>num(f[j],j,h))) : [[{content:"Sin datos para este período.", colSpan:nc, styles:{halign:"center",textColor:120}}]];
    doc.autoTable({ startY: 70, head:[h.columnas], body, foot, showFoot:"lastPage",
      theme:"grid", tableWidth:"auto", horizontalPageBreak: nc>22, horizontalPageBreakRepeat: 0,
      styles:{fontSize:fs, cellPadding:2.6, overflow:"linebreak", lineColor:[224,224,230], lineWidth:0.4, textColor:[20,20,22], valign:"middle"},
      headStyles:{fillColor:[17,17,19], textColor:255, fontStyle:"bold", halign:"center"}, footStyles:{fillColor:[241,241,244], textColor:[17,17,19], fontStyle:"bold"},
      alternateRowStyles:{fillColor:[248,248,250]},
      columnStyles: Object.fromEntries(h.columnas.map((c,j)=>[j, ((h.dinero||[]).includes(j) || h.filas.some(f=>typeof f[j]==="number")) ? {halign:"right"} : {}])),
      didParseCell:d=>{ if (d.section==="foot" && d.column.index>0) d.cell.styles.halign="right"; },
      margin:{left:28,right:28,top:70,bottom:34},
      didDrawPage:()=>{ doc.setFont("helvetica","bold"); doc.setFontSize(13); doc.setTextColor(20,20,22); doc.text(titulo, 28, 34, {maxWidth: W-56});
        doc.setFont("helvetica","normal"); doc.setFontSize(8.3); doc.setTextColor(95,95,104); doc.text(doc.splitTextToSize(pieAct37(D), W-56)[0], 28, 50);
        doc.setDrawColor(124,58,237); doc.setLineWidth(1.2); doc.line(28, 58, W-28, 58); doc.setTextColor(0); } });
  });
  const total = doc.getNumberOfPages(); for (let i=1;i<=total;i++){ doc.setPage(i); doc.setFontSize(8); doc.setTextColor(120); doc.text(`Hey Blackk · ${D.titulo}`, 28, H-16); doc.text(`Página ${i} de ${total}`, W-28, H-16, {align:"right"}); }
  guardar(`${D.archivo}_${sello37()}.pdf`, doc.output("blob"));
}
/** Barra de avance simple (partes con color y leyenda). */
function barraPartes(partes){
  const tot = partes.reduce((a,p)=>a+(p.v||0),0); if (!tot) return null;
  return el("div",{class:"grid"},
    el("div",{class:"barra-partes",role:"img","aria-label":partes.map(p=>`${p.t} ${u36(p.v)}`).join(", ")}, partes.filter(p=>p.v).map(p=>el("i",{style:`width:${(p.v/tot*100).toFixed(1)}%;background:${p.c}`,title:`${p.t}: ${u36(p.v)}`}))),
    el("div",{class:"row leyenda"}, partes.filter(p=>p.v).map(p=>el("span",{}, el("i",{class:"dot",style:`background:${p.c}`}), ` ${p.t} ${u36(p.v)} (${Math.round(p.v/tot*100)} %)`))));
}
const top5 = (titulo, filas) => filas.length ? el("div",{class:"card"}, el("h3",{text:titulo}), el("ol",{class:"top5"}, filas.slice(0,5))) : null;

/* ---------------- CLIENTES Y PEDIDOS ---------------- */
async function vClientes(main){
  const body = el("div",{class:"stack"}); main.append(body);
  const cargar = async ()=>{
    VOZ.detener(); body.textContent=""; body.append(el("div",{class:"card empty"}, el("span",{class:"spin"})," Leyendo la planilla de clientes…"));
    let D; try{ D = await apiS("clientesPedidos"); }catch(e){ body.textContent=""; return body.append(el("div",{class:"card notice bad",text:msgErr(e)})); }
    body.textContent=""; pintarClientes(body, D, cargar);
  };
  cargar();
}
/* 3.9zz12 · Pedido de María (16/11): bloque Pedidos compacto. Mercadería (pedido · enviado · falta), plata (pagó · debe) y las planillas de separación, sin textos de más. */
function botonSep(t, c, fmt){
  const b = el("button",{class:"btn sm",type:"button",text:t+(fmt==="pdf"?" · PDF":" · Excel")});
  b.onclick = async ()=>{ spinBtn(b, fmt==="pdf"?"Armando el PDF…":"Armando el Excel…");
    try{ const D = await apiS("descargaControl","separacion",c||""); await (fmt==="pdf" ? exportarPDF37(D) : exportarXLSX37(D)); }
    catch(e){ toast(e && e.message==="load" ? "No se pudo cargar el generador de archivos." : msgErr(e)); } unspin(b); };
  return b;
}
function pintarClientes(body, D, recargar){
  if (!document.getElementById("css-ped12")) document.head.append(el("style",{id:"css-ped12",text:".ped12{white-space:nowrap;font-size:13px}.ped12 th,.ped12 td{padding:6px 7px}.ped12 td:first-child button{padding:2px 4px;font-weight:600;text-align:left;white-space:nowrap}"}));
  const R = D.resumen, falta = R.pendiente||0;
  body.append(filaActualizacion(D, recargar));
  const ba = barraSeccion(D.audio, "Pedidos"); if (ba) body.append(ba);
  if (!R.clientes) return;
  const verPlata = R.pagado!=null;
  body.append(el("div",{class:"card"}, el("h2",{style:"margin:0 0 8px",text:"📦 Pedidos"}),
    el("div",{class:"hkpis"},
      hk("Pedido", u36(R.pedido), R.monto?moneyK(R.monto):""), hk("Enviado", u36(R.despachado), (R.avance||0)+" %", "pos"),
      hk("Falta enviar", u36(falta), R.separado?u36(R.separado)+" ya separado":"", falta?"neg":null),
      verPlata ? hk("Pagó", moneyK(R.pagado), R.pctPagado!=null?R.pctPagado+" %":"", "pos") : null,
      verPlata ? hk("Falta pagar", moneyK(R.faltaPagar||0), "a hoy", R.faltaPagar?"neg":null) : null),
    barraPartes([{t:"Enviado",v:R.despachado,c:"#16A34A"},{t:"Separado",v:R.separado,c:"#2563EB"},{t:"Falta",v:Math.max(0,falta-(R.separado||0)),c:"#D97706"}])));
  // Tabla única por cliente: tocá el nombre para el detalle
  const L = D.clientes.filter(c=>c.seCuenta).sort((a,b)=>(b.pendiente||0)-(a.pendiente||0) || (b.faltaPagar||0)-(a.faltaPagar||0)), n0 = v => Math.round(v||0).toLocaleString("es-AR"), mk = v => moneyK(v).replace("$ ",""), sum = k => L.reduce((a,c)=>a+(Number(c[k])||0),0);
  const tb = el("tbody",{}, L.map(c=>{ const [ic] = SEM36[c.estado]||[""]; const f = c.pendiente||0;   // orden: lo urgente primero (falta y debe)
    return el("tr",{}, el("td",{}, el("button",{class:"btn ghost sm",type:"button",onclick:()=>detalleCliente(c),text:(ic?ic+" ":"")+c.nombre+" ›"})),
      el("td",{class:"n"+(f?" neg":""),text:f?n0(f):"✓"}),
      verPlata ? el("td",{class:"n"+(c.faltaPagar?" neg":""),text:c.faltaPagar?mk(c.faltaPagar):(c.pagado!=null?"✓":"–")}) : null,
      el("td",{class:"n",text:n0(c.pedido)}), el("td",{class:"n",text:n0(c.despachado)}),
      verPlata ? el("td",{class:"n",text:c.pagado!=null?mk(c.pagado):"–"}) : null); }));
  tb.append(el("tr",{class:"tot"}, el("td",{text:"Total"}), el("td",{class:"n",text:n0(sum("pendiente"))}), verPlata ? el("td",{class:"n",text:mk(sum("faltaPagar"))}) : null,
    el("td",{class:"n",text:n0(sum("pedido"))}), el("td",{class:"n",text:n0(sum("despachado"))}), verPlata ? el("td",{class:"n",text:mk(sum("pagado"))}) : null));
  body.append(el("div",{class:"card"}, el("h3",{text:"Por cliente"}),
    el("div",{class:"tablewrap"}, el("table",{class:"compact ped12"},
      el("thead",{}, el("tr",{}, ...["Cliente","Falta u", ...(verPlata?["Debe $"]:[]), "Pedido u","Envió u", ...(verPlata?["Pagó $"]:[])].map((x,i)=>el("th",{class:i?"n":null,text:x})))), tb)),
    verPlata && R.clientesConPago && R.clientesConPago.length < R.clientes ? el("p",{class:"hint",text:"Sin «Abonado» cargado: "+L.filter(c=>c.pagado==null).map(c=>c.nombre).join(", ")+"."}) : null));
  // Lo que se puede separar + planillas
  const X = D.separacion;
  if (X) body.append(el("div",{class:"card"}, el("h3",{text:"📋 Para separar · grandes cuentas"}),
    el("div",{class:"hkpis"}, hk("Falta separar", u36(X.pendiente), "según «STOCK vs Pedidos»"+(X.clientes.some(c=>c.bloqueado)?" · sin las bloqueadas":""), X.pendiente?"neg":null), hk("Se puede separar hoy", u36(X.separar), `deja ${X.minimoLima} u en Lima`, "pos")),
    el("div",{class:"row descargas37"}, botonSep("⬇️ Todas","","xlsx"), botonSep("⬇️ Todas","","pdf")),
    X.clientes.filter(c=>!c.bloqueado && (c.pendiente||c.separar)).map(c=>el("div",{class:"row descargas37"}, el("b",{style:"min-width:110px",text:c.cliente}), el("span",{class:"hint",text:`hoy ${u36(c.separar)} de ${u36(c.pendiente)}`}), botonSep("⬇️",c.cliente,"xlsx"), botonSep("⬇️",c.cliente,"pdf"))),
    X.clientes.some(c=>c.bloqueado) ? el("p",{class:"notice bad",text:"⛔ No separar hasta confirmar el pago: "+X.clientes.filter(c=>c.bloqueado).map(c=>c.cliente).join(", ")+"."}) : null));
  const rojas = (R.alertas||[]).filter(a=>a.nivel==="rojo").slice(0,3);
  if (rojas.length) body.append(el("div",{class:"card"}, el("ul",{class:"alertas-rrhh"}, rojas.map(a=>el("li",{class:"al-rojo"}, el("span",{class:"sem",text:"🔴"}), el("div",{text:a.texto}))))));
  body.append(el("div",{class:"card"}, botonesDescarga("clientes","todos los clientes, por modelo y remitos")));
  if (S.user && S.user.rol==="admin") body.append(editorTipos(D.clientes, recargar));
}
function detalleCliente(c){
  const [ic,txt,cls] = SEM36[c.estado]||["","",""], f = c.pendiente||0;
  const m = modal(el("div",{class:"grid"},
    el("div",{class:"row"}, el("h2",{style:"margin:0",text:c.nombre}), el("span",{class:"pill "+cls,text:ic+" "+txt}), el("span",{class:"pill",text:c.tipo})),
    el("div",{class:"hkpis"}, hk("Pedido",u36(c.pedido), c.montoTotal?moneyK(c.montoTotal):""), hk("Enviado",u36(c.despachado), c.montoDespachado?moneyK(c.montoDespachado):"", "pos"),
      hk("Falta",u36(f), c.separado?u36(c.separado)+" separado":"", f?"neg":null),
      c.pagado!=null?hk("Pagó",moneyK(c.pagado),c.pctPagado!=null?c.pctPagado+" %":"","pos"):null, c.faltaPagar?hk("Debe",moneyK(c.faltaPagar),c.exigible?"a hoy "+moneyK(c.exigible):"","neg"):null),
    c.entregaEstimada && f ? el("p",{class:"hint",text:"Entrega estimada: "+fmtF(c.entregaEstimada)}) : null,
    c.separableYa ? el("p",{class:"notice ok",text:`👉 ${u36(c.separableYa)} se pueden separar ya (hay stock en Lima).`}) : null,
    (c.remitos||[]).length ? el("p",{class:"hint",text:"Envíos: "+c.remitos.map(r=>`${r.fecha?fmtF(r.fecha).slice(0,5)+" ":""}${u36(r.unidades)}`).join(" · ")}) : null,
    (c.topModelos||[]).length ? el("div",{}, el("h3",{text:"Lo que más falta"}), el("ol",{class:"top5"}, c.topModelos.map(x=>el("li",{}, el("b",{text:x.producto || [x.modelo,x.talle].filter(Boolean).join(" ")}), ` · ${u36(x.pendiente)} de ${u36(x.pedido)}`)))) : null,
    el("button",{class:"btn",type:"button",text:"Cerrar",onclick:()=>m.cerrar()})));
}
function editorTipos(L, recargar){
  const box = el("div",{class:"grid2"}, L.map(c=>{ const s = el("select",{"aria-label":"Tipo de "+c.nombre}, ...["Franquicia","Mayorista"].map(t=>el("option",{value:t,text:t,selected:c.tipo===t})));
    s.onchange = async ()=>{ try{ await apiS("setTipoCliente", c.clave, s.value); toast("✅ "+c.nombre+": "+s.value); recargar(); }catch(e){ toast(msgErr(e)); } };
    return el("label",{class:"f"}, c.nombre, s); }));
  return el("details",{class:"card"}, el("summary",{text:"⚙️ Tipo de cada cliente (Franquicia / Mayorista)"}), box, el("p",{class:"hint",text:"Se guarda en la app; la planilla no se toca."}));
}

/* ---------------- PRODUCCIÓN ---------------- */
/** 3.9zz6 · Verificación final por modelo: lo que llegó según INGRESO (planilla de María) contra lo vendido en Contabilium desde el 1/9 + el stock de HB Lima. */
function tabVerifIS(C){
  const F = C.filas, faltaIng = F.filter(f=>f.diferencia<=-10), faltaCtb = F.filter(f=>f.diferencia>=10), ok = F.filter(f=>Math.abs(f.diferencia)<10);
  const fila = f => el("tr",{}, el("td",{}, el("b",{text:f.producto}), el("span",{class:"hint",text:" "+f.modelo+(f.enIngreso?"":" · no está en INGRESO")+(f.pendientesIngreso?` · ${f.pendientesIngreso} fila(s) «Pendiente»`:"")})),
    el("td",{class:"n",text:u36(f.llego)}), el("td",{class:"n",text:u36(f.vendido)}), el("td",{class:"n",text:u36(f.stockLima)}), el("td",{class:"n "+(f.diferencia<0?"neg":"pos"),text:(f.diferencia>0?"+":"")+f.diferencia}));
  const tabla = (L, nota) => [el("div",{class:"tablewrap"}, el("table",{class:"compact"},
    el("thead",{}, el("tr",{}, ...["Modelo","Llegó (INGRESO)","Vendido","Stock Lima","Diferencia"].map((x,i)=>el("th",{class:i?"n":null,text:x})))),
    el("tbody",{}, L.map(fila)))), nota ? el("p",{class:"hint",text:nota}) : null];
  return [el("div",{class:"card"}, el("h2",{text:"✅ Verificación final: ingreso ↔ Contabilium"}),
    el("p",{class:"lead",text:`Por modelo: lo que llegó según INGRESO tendría que ser igual a lo vendido en Contabilium desde el ${fmtF(C.ventasDesde).slice(0,5)} más el stock de HB Lima. Diferencia = llegó − vendido − stock.`}),
    C.ventasIncompletas ? el("div",{class:"notice warn",text:`Faltan sumar ${C.pendientes||"algunos"} comprobantes de Contabilium (se completan solos después de cada actualización de las 10 y 14 h): las diferencias positivas pueden achicarse.`}) : null,
    C.filasSinSku ? el("div",{class:"notice warn",text:`${C.filasSinSku} fila(s) de INGRESO con mercadería llegada no tienen código SS27: no entran en esta verificación.`}) : null,
    el("div",{class:"hkpis"}, hk("Cuadran", String(ok.length), "diferencia menor a 10 u", "pos"), hk("Falta cargar en INGRESO", String(faltaIng.length), "Contabilium tiene más", faltaIng.length?"neg":null), hk("No figuran en Contabilium", String(faltaCtb.length), "INGRESO dice más", faltaCtb.length?"neg":null))),
    faltaIng.length ? el("div",{class:"card"}, el("h3",{text:"📥 Llegó pero no está cargado en INGRESO"}), tabla(faltaIng, "Contabilium vendió o tiene en stock más de lo que figura como llegado. Revisá en INGRESO: filas «Pendiente» que ya llegaron, o entregas sin cargar.")) : null,
    faltaCtb.length ? el("div",{class:"card"}, el("h3",{text:"🧾 Figura en INGRESO pero no aparece en Contabilium"}), tabla(faltaCtb, "Llegó más de lo que se vendió y queda en stock. Revisá: ingreso incompleto en Contabilium, traslados sin registrar, o la misma entrega cargada dos veces en INGRESO.")) : null,
    el("p",{class:"hint",text:`Datos: ${C.archivo} · ${C.comprobantes} comprobantes de Contabilium · calculado ${fmtF(String(C.ts).slice(0,10))}.`})];
}
/* ---------------- 3.9zz37 · PRODUCCIÓN: mercadería que entró por taller y por mes (pedido de María, 30/12) ---------------- */
const COL_TALL = ["#4F46E5","#DB2777","#16A34A","#D97706","#0891B2","#9333EA","#DC2626","#2563EB","#0D9488","#CA8A04","#BE185D","#64748B"];
const SIN_TALL = "Sin taller indicado";
const nU = n => Math.round(n||0).toLocaleString("es-AR");
/** Nombre del modelo sin el talle, para sumar todos los talles juntos. */
const modelo37 = t => String(t||"").replace(/#PREORDER/ig," ").replace(/\bTALLE\s+(ÚNICO|UNICO|\w+)\b/ig," ").replace(/\s+/g," ").trim().replace(/(\s+(XXS|XS|S|M|L|XL|XXL|XXXL|U|T?[1-4]|3[4-9]|4[0-8]))(?=$|\s+(NEGRO|BLANCO|CRUDO|BORDO|BORDÓ|NUDE|VISON|MARRON|MARRÓN|BEIGE|CHOCOLATE|ROJO|AZUL|VERDE|GRIS|ROSA)\s*$)/i,"").replace(/\s+/g," ").trim().toUpperCase();
async function vIngresosTaller(main){
  const body = el("div",{class:"stack"}); main.append(body);
  body.append(el("div",{class:"card empty"}, el("span",{class:"spin"})," Leyendo lo que entró de los talleres…"));
  let D; try{ D = await apiS("ingresosTalleres"); }catch(e){ body.textContent=""; return body.append(el("div",{class:"card notice bad",text:msgErr(e)})); }
  body.textContent=""; pintarIngresosTaller(body, D);
}
function pintarIngresosTaller(body, D){
  // Regla de María (30/12): si la carga no nombra un taller ni la compañía de tejidos, es un alta de producto, no mercadería que entró: no se cuenta.
  const TODO = D.items.map(x=>({fecha:x[0], mes:x[0].slice(0,7), hora:x[1], taller:x[2], sku:x[3], producto:x[4], modelo:modelo37(x[4]), u:x[5], dep:x[6], obs:x[7], costo:x[8], ss:/SS27$/i.test(String(x[3]||"").trim())}));   // 3.9zz38 · nueva temporada = código que termina en SS27
  const esAlta = x => x.taller===SIN_TALL && !/TALL+ER|TEJIDO/i.test(x.obs||""), T = TODO.filter(x=>!esAlta(x)), ALTAS = TODO.filter(esAlta)
  if (!T.length) return body.append(el("div",{class:"card empty",text:"Todavía no hay entradas de mercadería cargadas."}));
  const meses = [...new Set(T.map(x=>x.mes))].sort(), anios = [...new Set(meses.map(m=>m.slice(0,4)))].sort().reverse(), mesU = meses[meses.length-1];
  const sum = L => L.reduce((a,x)=>a+x.u,0), agr = (L,k) => { const o = {}; L.forEach(x=>{ const z = o[x[k]] = o[x[k]] || {k:x[k], u:0, n:0, val:0, sin:0, ult:"", mod:new Set()}; z.u += x.u; z.n++; if (x.costo) z.val += x.u*x.costo; else z.sin += x.u; if (x.fecha>z.ult) z.ult = x.fecha; z.mod.add(x.modelo); }); return Object.values(o).sort((a,b)=>b.u-a.u); };
  const col = {}; agr(T,"taller").filter(x=>x.k!==SIN_TALL).forEach((x,i)=>col[x.k]=COL_TALL[i%COL_TALL.length]); col[SIN_TALL] = "#94A3B8";
  let per = mesU, tal = "", tem = "";
  const enTem = x => !tem || (tem==="ss27")===x.ss, NOM_TEM = {ss27:"Nueva temporada SS27", resto:"Resto de los códigos"};
  const selS = el("select",{"aria-label":"Temporada"}, el("option",{value:"",text:"Todas"}), el("option",{value:"ss27",text:NOM_TEM.ss27}), el("option",{value:"resto",text:NOM_TEM.resto}));
  const selP = el("select",{"aria-label":"Período"}, el("option",{value:"todo",text:"Todo lo que entró"}), ...anios.map(a=>el("option",{value:a,text:"Año "+a})), ...meses.slice().reverse().map(m=>el("option",{value:m,text:capi(mesLargo(m))})));
  const selT = el("select",{"aria-label":"Taller"}, el("option",{value:"",text:"Todos los talleres"}), ...agr(T,"taller").map(x=>el("option",{value:x.k,text:x.k})));
  selP.value = per; const caja = el("div",{class:"stack"});
  const nomPer = () => per==="todo" ? `${mesLargo(meses[0])} a ${mesLargo(mesU)}` : per.length===4 ? "año "+per : mesLargo(per);
  const enPer = m => per==="todo" || m.startsWith(per), filtro = () => T.filter(x=>enPer(x.mes) && enTem(x) && (!tal || x.taller===tal));
  const archivo = () => { const L = filtro(), ms = [...new Set(L.map(x=>x.mes))].sort(), f = d=>d.split("-").reverse().join("/"), con = D.costos;
    const pT = agr(L,"taller"), pM = agr(L,"modelo"), hojas = [];
    hojas.push({nombre:"Por taller", columnas:["Taller","Unidades","% del total","Productos","Última entrega"].concat(con?["Valor a costo"]:[]), dinero:con?[5]:[], totales:con?[1,5]:[1], filas:pT.map(x=>[x.k, x.u, Math.round(x.u/(sum(L)||1)*1000)/10, x.mod.size, f(x.ult)].concat(con?[Math.round(x.val)]:[]))});
    if (ms.length>1){ const mt = {}; L.forEach(x=>{ mt[x.taller+"|"+x.mes] = (mt[x.taller+"|"+x.mes]||0)+x.u; });
      const porA = ms.length>14 ? [...new Set(ms.map(m=>m.slice(0,4)))] : [""];
      porA.forEach(a=>{ const mm = ms.filter(m=>m.startsWith(a)); hojas.push({nombre:"Taller por mes"+(a?" "+a:""), columnas:["Taller"].concat(mm.map(m=>capi(mesTxt(m))),["Unidades"]), totales:mm.map((m,i)=>i+1).concat([mm.length+1]), filas:pT.map(x=>[x.k].concat(mm.map(m=>mt[x.k+"|"+m]||0),[mm.reduce((s,m)=>s+(mt[x.k+"|"+m]||0),0)])).filter(r=>r[r.length-1])}); }); }
    hojas.push({nombre:"Por producto", columnas:["Producto y color","Unidades","Talleres"].concat(con?["Valor a costo"]:[]), dinero:con?[3]:[], totales:con?[1,3]:[1], filas:pM.map(x=>[x.k, x.u, [...new Set(L.filter(y=>y.modelo===x.k).map(y=>y.taller))].join(", ")].concat(con?[Math.round(x.val)]:[]))});
    const S7 = L.filter(x=>x.ss); if (!tem && S7.length) hojas.push({nombre:"Nueva temporada SS27", columnas:["Producto y color","Unidades","Talleres","Última entrega"].concat(con?["Valor a costo"]:[]), dinero:con?[4]:[], totales:con?[1,4]:[1], filas:agr(S7,"modelo").map(x=>[x.k, x.u, [...new Set(S7.filter(y=>y.modelo===x.k).map(y=>y.taller))].join(", "), f(x.ult)].concat(con?[Math.round(x.val)]:[]))});
    hojas.push({nombre:"Detalle", columnas:["Fecha","Taller","Código","Producto","Unidades","Depósito","Observación en Contabilium"], totales:[4], filas:L.slice().sort((a,b)=>b.fecha.localeCompare(a.fecha)||b.hora.localeCompare(a.hora)).map(x=>[f(x.fecha), x.taller, x.sku, x.producto, x.u, x.dep, x.obs])});
    return {titulo:"Ingresos de talleres · "+nomPer()+(tem?" · "+NOM_TEM[tem]:"")+(tal?" · "+tal:""), archivo:"Ingresos-talleres-"+per+(tem==="ss27"?"-SS27":tem?"-resto":"")+(tal?"-"+tal.normalize("NFD").replace(/[^A-Za-z]+/g,""):""), actualizado:D.leida||new Date().toISOString(), generado:new Date().toISOString(), por:D.por, aviso:null, hojas}; };
  const bajar = fmt => { const b = el("button",{class:"btn sm",type:"button",text:"⬇️ "+(fmt==="pdf"?"PDF":"Excel")}); b.onclick = async ()=>{ spinBtn(b, fmt==="pdf"?"Armando el PDF…":"Armando el Excel…");
    try{ const X = archivo(); await (fmt==="pdf" ? exportarPDF37(X) : exportarXLSX37(X)); }catch(e){ toast(e && e.message==="load" ? "No se pudo cargar el generador de archivos." : msgErr(e)); } unspin(b); }; return b; };
  const pintar = () => { caja.textContent = ""; selP.value = per; selT.value = tal; selS.value = tem;
    const L = filtro(), tot = sum(L), pT = agr(L,"taller"), pM = agr(L,"modelo"), conN = pT.filter(x=>x.k!==SIN_TALL), sinN = pT.find(x=>x.k===SIN_TALL), i = meses.indexOf(per), ant = i>0 ? sum(T.filter(x=>x.mes===meses[i-1] && enTem(x) && (!tal||x.taller===tal))) : 0, nM = new Set(L.map(x=>x.mes)).size;
    const curso = per===hoyAR39().slice(0,7);
    const tile = (k,v,s,c)=>el("div",{class:"kpi35 "+(c||"")}, el("span",{class:"k",text:k}), el("b",{class:"num",text:v}), s?el("span",{class:"s",text:s}):null);
    const val = L.reduce((a,x)=>a+(x.costo?x.u*x.costo:0),0), sinC = L.reduce((a,x)=>a+(x.costo?0:x.u),0);
    caja.append(el("div",{class:"kpis35"},
      tile("Entraron", nU(tot)+" u", i>=0 ? (curso?"hasta hoy":ant?`${tot>=ant?"▲":"▼"} ${Math.abs(Math.round((tot-ant)/ant*100))} % vs ${mesTxt(meses[i-1]).split(" ")[0]}`:"") : `${nU(tot/Math.max(1,nM))} por mes en promedio`, "in"),
      tile(tal?"Entregas":"Talleres", tal ? nU(new Set(L.map(x=>x.fecha)).size) : nU(conN.length), tal ? "días con entrega" : conN[0]?`el que más: ${conN[0].k}`:"", "est"),
      tile("Productos distintos", nU(pM.length), pM[0]?`el que más: ${pM[0].k.toLowerCase()}`:"", "ret"),
      D.costos ? tile("Valor a costo", mM35(val), sinC?`${nU(sinC)} u sin costo cargado`:"costo de Contabilium", "pos") : tile("Última entrega", L.length?fmtF(L.reduce((a,x)=>x.fecha>a?x.fecha:a,"")):"–", "", "pos")));
    if (!L.length) return caja.append(el("div",{class:"card empty",text:"No entró mercadería con ese filtro."}));
    const barras = (X, color) => { const mx = Math.max(1,...X.map(x=>x.u)); return el("div",{class:"bars35"}, X.map(x=>el("div",{class:"bar35"}, el("span",{class:"n",text:x.k,title:x.k}), el("span",{class:"b"}, el("i",{style:`width:${Math.max(2,x.u/mx*100).toFixed(1)}%;background:${color(x)}`})), el("b",{class:"num",text:nU(x.u)}), el("span",{class:"hint p",text:Math.round(x.u/(tot||1)*100)+" %"})))); };
    caja.append(el("div",{class:"grid35"},
      el("div",{class:"pan35"}, el("h3",{text:"🧵 Cuánto entró de cada taller"}), el("p",{class:"hint",text:"Unidades y parte del total"}), barras(pT, x=>col[x.k])),
      el("div",{class:"pan35"}, el("h3",{text:"👗 Lo que más entró"}), el("p",{class:"hint",text:"Por producto y color, todos los talles juntos"}), barras(pM.slice(0,12), ()=>"#4F46E5"), pM.length>12?el("p",{class:"hint",text:`y ${pM.length-12} productos más, en la descarga.`}):null)));
    if (sinN && !tal) caja.append(el("p",{class:"notice warn",text:`${nU(sinN.u)} unidades dicen que entraron de un taller, pero no cuál (${Math.round(sinN.u/(tot||1)*100)} % del período).`}));
    { const fA = tal ? 0 : sum(ALTAS.filter(x=>enPer(x.mes) && enTem(x))); if (fA>0) caja.append(el("p",{class:"hint",text:`No se cuentan ${nU(fA)} unidades cargadas sin nombrar taller ni compañía de tejidos: se toman como altas de producto.`})); }
    // 3.9zz38 · Nueva temporada: todo lo que entró con código terminado en SS27 (pedido de María, 30/12)
    const S7 = L.filter(x=>x.ss);
    if (!tem){ const u7 = sum(S7), m7 = agr(S7,"modelo"), t7 = agr(S7,"taller"), c7 = t7.filter(x=>x.k!==SIN_TALL), v7 = S7.reduce((a,x)=>a+(x.costo?x.u*x.costo:0),0), mes7 = agr(S7,"mes").sort((a,b)=>a.k.localeCompare(b.k));
      const b7 = (X, color) => { const mx = Math.max(1,...X.map(x=>x.u)); return el("div",{class:"bars35"}, X.map(x=>el("div",{class:"bar35"}, el("span",{class:"n",text:x.k,title:x.k}), el("span",{class:"b"}, el("i",{style:`width:${Math.max(2,x.u/mx*100).toFixed(1)}%;background:${color}`})), el("b",{class:"num",text:nU(x.u)}), el("span",{class:"hint p",text:Math.round(x.u/(u7||1)*100)+" %"})))); };
      caja.append(el("div",{class:"pan35"}, el("div",{class:"row"}, el("h3",{style:"margin:0",text:"🌸 Nueva temporada SS27"}), el("span",{class:"spacer"}), S7.length?el("button",{class:"btn sm",type:"button",text:"Ver solo SS27",onclick:()=>{ tem="ss27"; pintar(); }}):null),
        el("p",{class:"hint",text:"Todo lo que entró en este período con código terminado en SS27."}),
        !S7.length ? el("p",{class:"hint",text:"En este período no entró mercadería de la nueva temporada."}) : el("div",{class:"stack"},
          el("div",{class:"kpis35"}, tile("Entraron SS27", nU(u7)+" u", `${Math.round(u7/(tot||1)*100)} % de lo que entró`, "in"), tile("Talleres", nU(c7.length), c7[0]?`el que más: ${c7[0].k}`:"", "est"),
            tile("Productos SS27", nU(m7.length), `el que más: ${m7[0].k.toLowerCase()}`, "ret"), D.costos ? tile("Valor a costo", mM35(v7), "", "pos") : tile("Última entrega", fmtF(S7.reduce((a,x)=>x.fecha>a?x.fecha:a,"")), "", "pos")),
          el("div",{class:"grid35"}, el("div",{}, el("p",{class:"hint",text:"Lo que más entró"}), b7(m7.slice(0,12), "#DB2777"), m7.length>12?el("p",{class:"hint",text:`y ${m7.length-12} productos más, en la descarga.`}):null),
            el("div",{}, mes7.length>1 ? [el("p",{class:"hint",text:"Por mes"}), b7(mes7.map(x=>({k:capi(mesTxt(x.k)),u:x.u})), "#9333EA")] : [el("p",{class:"hint",text:"Por taller"}), b7(t7, "#9333EA")]))))); }
    // mes a mes, apilado por taller
    const anioG = per==="todo" ? null : per.slice(0,4), ms = (anioG ? meses.filter(m=>m.startsWith(anioG)) : meses).slice(-12), TT = T.filter(x=>enTem(x) && (!tal || x.taller===tal)), mt = {}; TT.forEach(x=>{ const z = mt[x.mes] = mt[x.mes]||{}; z[x.taller] = (z[x.taller]||0)+x.u; });
    const chico = (window.innerWidth||800)<600, W = chico?360:640, H = chico?200:220, bw = (W-12)/ms.length, mxM = Math.max(1,...ms.map(m=>Object.values(mt[m]||{}).reduce((a,b)=>a+Math.max(0,b),0)))*1.12, y = v=>14+(H-40)*(1-v/mxM);
    const sv = svg35("svg",{viewBox:`0 0 ${W} ${H}`,class:"tend35",role:"img","aria-label":"Unidades que entraron por mes"});
    ms.forEach((m,j)=>{ const g = svg35("g",{class:"tend35-m"+(m===per?" on":""),tabindex:0,role:"button","aria-label":mesLargo(m)}), x0 = 6+j*bw, w = Math.min(46,bw*0.62); let ac = 0;
      g.append(svg35("rect",{x:x0+1,y:2,width:bw-2,height:H-4,rx:8,class:"tend35-bg"}));
      Object.entries(mt[m]||{}).filter(z=>z[1]>0).sort((a,b)=>b[1]-a[1]).forEach(([t,v])=>{ const r = svg35("rect",{x:x0+bw/2-w/2,y:y(ac+v),width:w,height:Math.max(0.5,y(ac)-y(ac+v)),fill:col[t]}); r.append(svg35("title",{},`${t}: ${nU(v)} u`)); g.append(r); ac += v; });
      g.append(svg35("text",{x:x0+bw/2,y:y(ac)-4,"text-anchor":"middle","font-size":chico?9:11,"font-weight":600,fill:"currentColor"}, nU(ac)), svg35("text",{x:x0+bw/2,y:H-10,"text-anchor":"middle","font-size":chico?10:12,"font-weight":m===per?700:400,fill:"currentColor"}, capi(mesTxt(m).split(" ")[0])));
      const ir = ()=>{ per = per===m ? m.slice(0,4) : m; pintar(); }; g.onclick = ir; g.onkeydown = e=>{ if (e.key==="Enter"||e.key===" "){ e.preventDefault(); ir(); } }; sv.append(g); });
    caja.append(el("div",{class:"pan35"}, el("h3",{text:"📅 Mes a mes"}), sv, el("div",{class:"gc35"}, agr(TT.filter(x=>ms.includes(x.mes)),"taller").map(x=>el("span",{class:"ley35-in"}, el("i",{style:`background:${col[x.k]}`}), " "+x.k))), el("p",{class:"hint",text:"Tocá un mes para verlo; tocalo de nuevo para volver al año."})));
    // cuadro taller x mes
    const pA = agr(TT.filter(x=>ms.includes(x.mes)),"taller");
    if (ms.length>1) caja.append(el("div",{class:"pan35"}, el("h3",{text:"📋 Unidades por taller y mes"}), el("div",{class:"tablewrap"}, el("table",{class:"compact t30"},
      el("thead",{}, el("tr",{}, el("th",{text:"Taller"}), ...ms.map(m=>el("th",{class:"n",text:capi(mesTxt(m))})), el("th",{class:"n",text:"Total"}))),
      el("tbody",{}, ...pA.map(x=>el("tr",{}, el("td",{class:"lab30",text:x.k}), ...ms.map(m=>el("td",{class:"n",text:(mt[m]||{})[x.k]?nU(mt[m][x.k]):"–"})), el("td",{class:"n"}, el("b",{text:nU(x.u)})))),
        el("tr",{class:"tot38"}, el("td",{class:"lab30",text:"Total"}), ...ms.map(m=>el("td",{class:"n",text:nU(Object.values(mt[m]||{}).reduce((a,b)=>a+b,0))})), el("td",{class:"n",text:nU(pA.reduce((a,x)=>a+x.u,0))}))))))); 
    const det = L.slice().sort((a,b)=>b.fecha.localeCompare(a.fecha)||b.hora.localeCompare(a.hora));
    caja.append(el("details",{class:"pan35 det35b"}, el("summary",{text:`🔎 Detalle, entrega por entrega (${det.length} renglones)`}), el("div",{class:"tablewrap"}, el("table",{class:"compact t30"}, el("thead",{}, el("tr",{}, ...["Fecha","Taller","Producto"].map(t=>el("th",{text:t})), el("th",{class:"n",text:"Unidades"}))),
      el("tbody",{}, det.slice(0,150).map(x=>el("tr",{}, el("td",{text:fmtF(x.fecha)}), el("td",{text:x.taller}), el("td",{text:x.producto}), el("td",{class:"n",text:nU(x.u)})))))), det.length>150?el("p",{class:"hint",text:"Se muestran los últimos 150. Están todos en la descarga."}):null));
  };
  selP.onchange = ()=>{ per = selP.value; pintar(); }; selT.onchange = ()=>{ tal = selT.value; pintar(); }; selS.onchange = ()=>{ tem = selS.value; pintar(); };
  body.append(el("div",{class:"card db35"}, el("div",{class:"row"}, el("h2",{style:"margin:0",text:"🧵 Mercadería que entró"}), el("span",{class:"spacer"}), bajar("xlsx"), bajar("pdf")),
    el("div",{class:"row",style:"margin:8px 0"}, el("label",{class:"f"},"Período",selP), el("label",{class:"f"},"Taller",selT), el("label",{class:"f"},"Temporada",selS)),
    el("p",{class:"hint",text:`Contabilium › Entradas y salidas${D.hasta?` · leído hasta el ${fmtF(D.hasta)}`:""}. Se descarga lo que está elegido arriba.`}), caja));
  pintar();
}
async function vProduccion(main){
  const body = el("div",{class:"stack"}); main.append(body);
  const cargar = async ()=>{
    VOZ.detener(); body.textContent=""; body.append(el("div",{class:"card empty"}, el("span",{class:"spin"})," Leyendo producción…"));
    let D; try{ D = await apiS("produccionPanel"); }catch(e){ body.textContent=""; return body.append(el("div",{class:"card notice bad",text:msgErr(e)})); }
    body.textContent=""; pintarProduccion(body, D, cargar);
  };
  cargar();
}
const EST_T = {llegado:["🟢","Llegado","ok"], en_produccion:["🟡","En producción","warn"], por_llegar:["⚪","Por llegar",""], atrasado:["🔴","Atrasado","bad"]};
/* 3.9m · Pestañas simples (recuerda la última elegida en este teléfono). tabs = [[clave, título, () => [nodos]], …] */
function pestanas39(clave, tabs){
  const bar = el("div",{class:"tabs39",role:"tablist"}), panel = el("div",{class:"stack tabpanel39",role:"tabpanel"});
  let act = null; try{ act = localStorage.getItem("hb_tab_"+clave); }catch(e){}
  if (!tabs.some(t=>t[0]===act)) act = tabs[0][0];
  const ver = k => { try{ localStorage.setItem("hb_tab_"+clave, k); }catch(e){}
    [...bar.children].forEach(b=>b.setAttribute("aria-selected", String(b.dataset.k===k)));
    panel.textContent=""; let r = [];
    try{ r = [].concat(tabs.find(x=>x[0]===k)[2]() || []); }catch(e){ r = [el("p",{class:"card notice bad",text:"No se pudo mostrar esta parte: "+(e && e.message || e)})]; }
    r.filter(Boolean).forEach(n=>panel.append(n));
    if (!panel.children.length) panel.append(el("p",{class:"card hint",text:"Todavía no hay datos para mostrar acá."})); };
  tabs.forEach(([k,t])=>{ const b = el("button",{class:"tab39",type:"button",role:"tab","data-k":k,text:t}); b.onclick = ()=>ver(k); bar.append(b); });
  ver(act);
  return el("div",{class:"tabs39-wrap"}, bar, panel);
}
const MES39 = m => ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"][Number(String(m).slice(5,7))-1];
/** 3.9q · Distribución SS27: últimos ingresos, compromisos por gran cuenta y cuánto repartir sin dejar a Lima con menos de 5 u. */
function tabDistribucion(X){
  const out = [], T = X.totales;
  out.push(el("div",{class:"card"}, el("div",{class:"row"}, el("h2",{style:"margin:0",text:"📦 Distribución · Nueva temporada SS27"}), el("span",{class:"spacer"}), el("span",{class:"pill",text:`Mínimo en Lima: ${X.minimoLima} u por producto y talle`})),
    el("div",{class:"hkpis",style:"margin-top:10px"}, hk("Pendiente de separar", u36(T.pendiente), "grandes cuentas habilitadas", "neg"), hk("Se puede separar hoy", u36(T.separar), "sin bajar Lima de 5", "pos"), hk("En producción", u36(T.enProduccion), "OT abiertas"), T.aValidar ? hk("Para validar", String(T.aValidar)+" productos", "fuentes no coinciden", "neg") : null),
    el("p",{class:"hint",text:"Solo cuenta la producción SS27. «Pendiente» ya descuenta lo que cada cliente se llevó y lo que está separado en su depósito, así nada se cuenta dos veces. La app recomienda: no mueve stock ni cambia planillas."})));
  if (X.recordatorios.length) out.push(el("div",{class:"card"}, el("h3",{text:"🔔 Recordatorios"}),
    el("ul",{class:"alertas-rrhh"}, X.recordatorios.slice(0,8).map(r=>el("li",{class:"al-"+(r.nivel==="rojo"?"rojo":"amarillo")}, el("span",{class:"sem",text:r.nivel==="rojo"?"🔴":"🟡"}), el("div",{text:r.texto}))))));
  if (X.ingresos.length) out.push(el("div",{class:"card"}, el("h3",{text:"📥 Últimos ingresos · SS27"}),
    el("ol",{class:"lista39"}, X.ingresos.slice(0,8).map(i=>el("li",{}, el("b",{text:i.producto}), ` · ingresaron ${u36(i.cantidad)} el ${fmtF(i.fecha).slice(0,5)}`,
      el("span",{class:"hint",text: i.comprometido==null ? " · ⚠️ sin cruce con «STOCK vs Pedidos»: validar" : ` · comprometido ${u36(i.comprometido)} · separar hoy ${u36(i.separar)} · quedaría en Lima ${i.quedaLima==null?"sin dato":u36(i.quedaLima)}${i.validar?" · validar":""}`})))) ));
  const bx1 = botonSep;   // 3.9zz12
  out.push(el("div",{class:"card"}, el("h3",{text:"📋 Planillas de separación (Excel y PDF)"}),
    el("p",{class:"hint",text:"Solo lo que realmente falta separar: pendiente de «STOCK vs Pedidos» menos lo que se llevó, lo separado y lo ya confirmado. Cada archivo trae las hojas «Falta separar», «Movimientos» e «Inconsistencias», con la fuente de cada cantidad. Miami no lleva mercadería hasta confirmar el pago."}),
    el("div",{class:"row descargas37"}, bx1("⬇️ Consolidado (todas)","","xlsx"), bx1("⬇️ Consolidado (todas)","","pdf")),
    X.clientes.filter(c=>!c.bloqueado).map(c=>el("div",{class:"row descargas37"}, bx1("⬇️ "+c.cliente, c.cliente, "xlsx"), bx1("⬇️ "+c.cliente, c.cliente, "pdf")))));
  if ((X.confirmados||[]).length) out.push(el("div",{class:"card"}, el("h3",{text:"✅ Separaciones ya confirmadas (no se vuelven a pedir)"}),
    el("ul",{class:"ant38-av"}, X.confirmados.map(m=>el("li",{text:`${m.cliente} · ${m.producto} · ${u36(m.u)} — falta reflejarlo en la planilla del cliente`})))));
  if (X.clientes.length) out.push(el("div",{class:"card"}, el("h3",{text:"🤝 Por gran cuenta"}),
    el("div",{class:"lista-cli"}, X.clientes.map(c=>el("div",{class:"cli37"+(c.bloqueado?" bloq39":"")},
      el("b",{text:c.cliente}), c.estadoPago ? el("span",{class:"pill "+(c.bloqueado?"bad":""),text:c.bloqueado?"⛔ "+c.estadoPago:c.estadoPago}) : null,
      el("span",{class:"hint",text:`Pidió ${u36(c.pedido)} · se llevó ${u36(c.sellevo)} · separado ${u36(c.separado)} · pendiente ${u36(c.pendiente)}`}),
      c.bloqueado ? el("span",{class:"notice bad",text:"No separar mercadería hasta confirmar el pago."}) :
        el("span",{text: c.separar ? `👉 Separar hoy ${u36(c.separar)}: `+c.top.map(x=>`${x.producto} ${x.separar}`).join(" · ")+(c.pendiente>c.separar?` (faltan ${u36(c.pendiente-c.separar)} por falta de stock)`:"") : c.pendiente ? "Sin stock para separar hoy sin bajar Lima de 5." : "✅ Nada pendiente."}),
      c.validar ? el("span",{class:"hint",text:"⚠️ "+c.validar}) : null)))));
  const P = X.productos.filter(p=>p.pendiente||p.alertas.length).slice(0,6);
  if (P.length) out.push(el("div",{class:"card"}, el("h3",{text:"🧮 Productos con más pendiente"}),
    el("ol",{class:"top5"}, P.slice(0,5).map(p=>el("li",{}, el("b",{text:p.producto}), ` · Lima ${p.stock==null?"sin dato":u36(p.stock)} · pendiente ${u36(p.pendiente)} · separar ${u36(p.asignado)} · queda ${p.quedaLima==null?"–":u36(p.quedaLima)}`,
      p.distribucion.length ? el("span",{class:"hint",text:" · "+p.distribucion.map(a=>`${a.cliente} ${a.separar}`).join(", ")}) : null,
      p.alertas.length ? el("span",{class:"hint",text:" · ⚠️ "+p.alertas[0]}) : null))),
    el("p",{class:"hint",text:"Criterio: primero los compromisos de cada cliente; si no alcanza, se reparte en proporción a lo que le falta a cada uno (no en partes iguales), siempre dejando 5 u en Lima. Si la planilla y Contabilium no coinciden, se usa el stock menor y se marca para validar."}),
    botonesDescarga("distribucion","por producto y talle, por cliente y últimos ingresos")));
  return out;
}
/** 3.9o · Lo más vendido de SS27 (Contabilium, última semana) con su stock: alerta si quedan menos de 5 u. */
function cardSS27Stock(R){
  const L = R.ss27Top || []; if (!L.length) return null;
  return el("div",{class:"card"}, el("h3",{text:"🌱 SS27 que más se vende · stock en Contabilium"}),
    el("ol",{class:"top5"}, L.slice(0,5).map(x=>el("li",{}, el("b",{text:x.nombre||x.codigo}), ` · vendió ${x.unidades} u`,
      x.stock==null ? null : x.stock<5 ? el("span",{class:"pill bad",text:x.stock<=0?"⚠️ sin stock":`⚠️ quedan ${x.stock} u`}) : el("span",{class:"hint",text:` · stock ${x.stock} u`})))),
    el("p",{class:"hint",text:"Alerta cuando quedan menos de 5 unidades. Ventas de la última semana; stock total de Contabilium (se lee en cada actualización)."}));
}
/* 3.9zz12 · Pedido de María (16/11): Producción compacta. Lo que ingresó, lo que falta producir (con taller y estado si no entró)
   y el costo de cada cosa (Contabilium · Productos y servicios → costo interno). Distribución, verificación y stock quedan en pestañas. */
function pintarProduccion(body, D, recargar){
  const R = D.resumen, S = R.stock, F = R.falta, T = R.taller, P = R.prod, E = T && T.estados;
  body.append(filaActualizacion(D, recargar));
  const ba = barraSeccion(D.audio, "Producción"); if (ba) body.append(ba);
  const n0 = v => Math.round(v||0).toLocaleString("es-AR"), cst = v => v==null ? "–" : moneyK(v);
  const plan = R.planificado||0, ing = R.ingresado||0, falta = P ? P.faltaTotal : (R.enProceso||0)+(R.sinIniciar||0);   // jurado: igual que la tabla «Falta entrar»
  body.append(el("div",{class:"card"}, el("h2",{style:"margin:0 0 8px",text:"🧵 Producción"}),
    el("div",{class:"hkpis"},
      hk("Planificado", u36(plan), (R.articulos||0)+" artículos"),
      hk("Ingresó", u36(ing), (R.avance||0)+" %"+(P&&P.conCostos?" · costo "+moneyK(P.costoIngresado):""), "pos"),
      hk("Falta producir", u36(falta), P&&P.conCostos?"costo "+moneyK(P.costoFalta):"", falta?"neg":null),
      E && E.atrasado.pedidos ? hk("Atrasado", u36(E.atrasado.unidades), E.atrasado.pedidos+(E.atrasado.pedidos===1?" pedido":" pedidos"), "neg") : null,
      E && E.por_llegar.unidades ? hk("Sin taller", u36(E.por_llegar.unidades), E.por_llegar.pedidos+" pedidos") : null),
    E ? barraPartes([{t:"Ingresó",v:ing,c:"#16A34A"},{t:"En taller",v:E.en_produccion.unidades,c:"#D97706"},{t:"Atrasado",v:E.atrasado.unidades,c:"#DC2626"},{t:"Sin taller",v:E.por_llegar.unidades,c:"#9CA3AF"}]) : null,
    P && P.sinCosto ? el("p",{class:"hint",text:`${P.sinCosto} artículo(s) sin costo en Contabilium (no suman en los costos).`}) : null,
    P && !P.conCostos ? el("p",{class:"hint",text:"Los costos de Contabilium se leen todos los días en el control de las 12 h."}) : P && P.costosAl ? el("p",{class:"hint",text:"Costos de Contabilium al "+fmtF(String(P.costosAl).slice(0,10))+"."}) : null));
  if (!document.getElementById("css-ped12")) document.head.append(el("style",{id:"css-ped12",text:".ped12{white-space:nowrap;font-size:13px}.ped12 th,.ped12 td{padding:6px 7px}.ped12 td:first-child button{padding:2px 4px;font-weight:600;text-align:left;white-space:nowrap}"}));
  const tabla = (cols, filas, tot) => el("div",{class:"tablewrap"}, el("table",{class:"compact ped12"}, el("thead",{}, el("tr",{}, ...cols.map((x,i)=>el("th",{class:i?"n":null,text:x})))), el("tbody",{}, filas, tot||null)));
  if (P){
    // Lo que falta entrar: taller, estado y costo
    const L = P.faltan, ver = L.slice(0,15);
    body.append(el("div",{class:"card"}, el("h3",{text:`✂️ Falta entrar · ${u36(L.reduce((a,x)=>a+x.falta,0))}`}),
      tabla(["Producto","Falta","Estado","Costo","Taller","Prometida"], ver.map(x=>el("tr",{}, el("td",{style:"white-space:normal;min-width:130px",text:x.producto}), el("td",{class:"n neg",text:n0(x.falta)}),
        el("td",{class:"n"}, el("span",{class:"pill "+(x.atrasado?"bad":x.estado==="Sin taller"?"":"warn"),text:x.estado})), el("td",{class:"n",text:cst(x.costo)}), el("td",{class:"n",text:x.taller}), el("td",{class:"n",text:x.prometida?fmtF(x.prometida).slice(0,5):"–"})))),
      L.length>15 ? el("p",{class:"hint",text:`Y ${L.length-15} más en la descarga.`}) : null, botonesDescarga("falta","modelo, talle, cantidad y taller")));
    // Lo que ingresó este mes
    const I = P.ingreso;
    body.append(el("div",{class:"card"}, el("h3",{text:`📥 Ingresó en ${MES39(P.mes)} · ${u36(I.reduce((a,x)=>a+x.u,0))}`+(I.some(x=>x.costo!=null)?" · "+moneyK(I.reduce((a,x)=>a+(x.costo||0),0)):"")}),
      I.length ? tabla(["Producto","Unidades","Fecha","Taller","Costo"], I.slice(0,12).map(x=>el("tr",{}, el("td",{style:"white-space:normal;min-width:150px",text:x.producto+(x.completo?" ✅":"")}), el("td",{class:"n",text:n0(x.u)}), el("td",{class:"n",text:fmtF(x.fecha).slice(0,5)}), el("td",{class:"n",text:x.taller}), el("td",{class:"n",text:cst(x.costo)})))) : el("p",{class:"hint",text:"Todavía no ingresó mercadería este mes."}),
      I.length>12 ? el("p",{class:"hint",text:`Y ${I.length-12} más en la descarga.`}) : null, botonesDescarga("taller","todo lo que ingresó y los pedidos de taller")));
    // Talleres
    body.append(el("div",{class:"card"}, el("h3",{text:"🚚 Talleres"}),
      tabla(["Taller","Pedido","Llegó","Falta","Atrasados","Costo de lo que falta"], P.talleres.filter(t=>t.pedido).map(t=>el("tr",{}, el("td",{}, el("button",{class:"btn ghost sm",type:"button",onclick:()=>detalleTallerUI(t.taller),text:t.taller+" ›"})),
        el("td",{class:"n",text:n0(t.pedido)}), el("td",{class:"n",text:n0(t.llego)}), el("td",{class:"n"+(t.falta?" neg":""),text:t.falta?n0(t.falta):"✓"}), el("td",{class:"n"+(t.atrasados?" neg":""),text:t.atrasados?String(t.atrasados):"–"}), el("td",{class:"n",text:t.costoFalta?moneyK(t.costoFalta):"–"}))))));
  }
  const rojas = (R.alertas||[]).filter(a=>a.nivel==="rojo").slice(0,2);
  if (rojas.length) body.append(el("div",{class:"card"}, el("ul",{class:"alertas-rrhh"}, rojas.map(a=>el("li",{class:"al-rojo"}, el("span",{class:"sem",text:"🔴"}), el("div",{text:a.texto}))))));
  if (R.trello || esMaria40()) body.append(cardTrello(R, recargar));   // 3.9zz14
  const tabs = [];
  if (R.distribucion) tabs.push(["dist","📦 Distribución SS27", ()=>tabDistribucion(R.distribucion)]);
  if (D.concil && (D.concil.filas||[]).length) tabs.push(["verif","✅ Verificación con Stock", ()=>tabVerifIS(D.concil)]);
  if (S) tabs.push(["stock","🏬 Stock Lima", ()=>[el("div",{class:"card"},
    el("div",{class:"hkpis"}, hk("Hay", u36(S.fisico), "stock físico"), hk("Comprometido", u36(S.comprometido), "para pedidos"), hk("Libre", u36(S.libre), "para vender", "pos"), S.faltante ? hk("Falta para pedidos", u36(S.faltante), "", "neg") : null),
    botonesDescarga("stock","por modelo, color y talle")), cardSS27Stock(R)]]);
  if (!P && F) tabs.push(["falta","✂️ Falta producir", ()=>[el("div",{class:"card"}, el("div",{class:"hkpis"}, hk("Total", u36(F.total), "", "neg"), hk("Para pedidos", u36(F.paraPedidos)), hk("Para stock mínimo", u36(F.paraMinimo))), botonesDescarga("falta","modelo, talle, cantidad y taller"))]]);
  if (tabs.length) body.append(pestanas39("prod", tabs));
  body.append(el("p",{class:"hint",text: D.fuenteIP ? `📄 ${D.fuenteIP.archivo} (modificada ${fmtF(String(D.fuenteIP.modificado).slice(0,10))}) · costos: Contabilium.` : "⚠️ No se pudo leer la planilla de ingreso y producción."}));
}
async function detalleTallerUI(taller){
  let d; try{ d = await apiS("detalleTaller", taller); }catch(e){ return toast(msgErr(e)); }
  const m = modal(el("div",{class:"grid"}, el("h2",{style:"margin:0",text:"🧵 "+d.taller}),
    el("div",{class:"hkpis"}, hk("Pedido",u36(d.pedido),`${d.pedidos} pedidos`), hk("Llegó",u36(d.llegado)), d.falta?hk("Falta",u36(d.falta),"","neg"):null),
    el("ol",{class:"top5"}, d.lineas.map(x=>{ const [ic,t,c]=EST_T[x.estado]; return el("li",{}, el("b",{text:x.modelo}), ` · pedido ${x.pedido} · llegó ${x.llegado}${x.falta?" · falta "+x.falta:""}${x.ultima?" · últ. "+fmtF(x.ultima).slice(0,5):""}${x.prometida?" · prom. "+fmtF(x.prometida).slice(0,5):""} `, el("span",{class:"pill "+c,text:ic+" "+t})); })),
    d.masDe8 ? el("p",{class:"hint",text:"Hay más pedidos de este taller: están en «Descargar Excel / PDF»."}) : null,
    el("button",{class:"btn",type:"button",text:"Cerrar",onclick:()=>m.cerrar()})));
}

/* ---------------- PERMISOS DE JEFES (solo administración) ---------------- */
async function vPermisosJefes(body){
  if (!(S.user && S.user.rol==="admin")) return body.append(el("div",{class:"card notice bad",text:"Solo la administración ve y cambia los permisos."}));
  body.append(el("div",{class:"card empty"}, el("span",{class:"spin"})," Cargando jefes…"));
  let P; try{ P = await apiS("permisosJefes"); }catch(e){ body.textContent=""; return body.append(el("div",{class:"card notice bad",text:msgErr(e)})); }
  body.textContent="";
  // 3.9zy · también empleados: un empleado con alguna sección habilitada entra al panel con su mismo usuario y PIN
  const jefes = P.jefes.filter(j=>j.rol==="responsable").concat(P.jefes.filter(j=>j.rol==="empleado"));
  const card = el("div",{class:"card"}, el("h2",{text:"🔐 Permisos de jefes y empleados"}),
    el("p",{class:"lead",text:"Un interruptor por sección. Lo que una persona no tiene habilitado no aparece en su menú y el servidor no le envía esos datos. Un empleado arranca sin ninguna sección (solo fichar); si le habilitás una, entra por «Jefes y Administración» con su mismo usuario y PIN."}));
  if (!jefes.length) card.append(el("p",{class:"hint",text:"Cuando des de alta a una persona en Personal, aparece acá."}));
  const head = el("tr",{}, el("th",{text:"Jefe"}), ...P.secciones.map(s=>el("th",{class:"vert",text:s.nombre})));
  const tb = el("tbody",{}, jefes.map(j=>el("tr",{}, el("th",{scope:"row"}, j.nombre, el("small",{class:"hint",text:j.rol==="empleado"?" · empleado":" · jefe"})), ...P.secciones.map(s=>{
    const c = el("input",{type:"checkbox",role:"switch",checked:j.permisos.includes(s.id),"aria-label":`${s.nombre} para ${j.nombre}`});
    c.onchange = async ()=>{ c.disabled=true; try{ const u = await apiS("setPermisoJefe", j.id, s.id, c.checked); j.permisos = u.permisos; toast(`✅ ${j.nombre}: ${c.checked?"habilitado":"quitado"} «${s.nombre}»`); }
      catch(e){ c.checked=!c.checked; toast(msgErr(e)); } c.disabled=false; };
    return el("td",{class:"sw"}, el("label",{class:"switch"}, c, el("span",{})));
  }))));
  if (jefes.length) card.append(el("div",{class:"tablewrap"}, el("table",{class:"compact permisos"}, el("thead",{}, head), tb)));
  card.append(el("p",{class:"hint",text:"Cada cambio pide tu PIN (vale 5 minutos) y queda en el Historial: quién, cuándo y qué cambió. La administración tiene acceso a todo."}));
  body.append(card);
}

/* ---------------- Tarjetas para el resumen general (KPIs) ---------------- */
function cardsControlResumen(K){
  const out = [];
  const C = K.clientes36, P = K.produccion36;
  if (C && C.clientes) out.push(el("div",{class:"card"}, el("div",{class:"row"}, el("h2",{style:"margin:0",text:"📦 Clientes y pedidos"}), el("span",{class:"spacer"}), el("button",{class:"btn sm",type:"button",text:"Ver sección",onclick:()=>ir("clientes")})),
    el("div",{class:"hkpis"}, hk("Despachado",u36(C.despachado),(C.avance||0)+" %"), C.separado?hk("Separado",u36(C.separado)):null, C.pendiente?hk("Pendiente",u36(C.pendiente),"","neg"):null,
      C.pagado!=null?hk("Pagó",moneyK(C.pagado)):null, C.faltaPagar?hk("Falta pagar",moneyK(C.faltaPagar),"","neg"):null),
    (C.alertas||[]).length ? el("ul",{class:"lista-avisos"}, C.alertas.slice(0,3).map(a=>el("li",{text:(a.nivel==="rojo"?"🔴 ":"🟡 ")+a.texto}))) : null));
  if (false && P && (P.planificado || P.stockFisico)) out.push(el("div",{class:"card"}, el("div",{class:"row"}, el("h2",{style:"margin:0",text:"🧵 Producción"}), el("span",{class:"spacer"}), el("button",{class:"btn sm",type:"button",text:"Ver sección",onclick:()=>ir("produccion")})),
    el("div",{class:"hkpis"}, P.stockLibre!=null?hk("Stock real Lima",u36(P.stockLibre),"libre"):null, P.faltaProducir?hk("Falta producir",u36(P.faltaProducir),"","neg"):null,
      P.taller?hk("Taller: llegó",u36(P.taller.llegado)):null, P.taller&&P.taller.enProduccion?hk("En producción",u36(P.taller.enProduccion)):null, P.taller&&P.taller.porLlegar?hk("Por llegar",u36(P.taller.porLlegar)):null),
    (P.alertas||[]).length ? el("ul",{class:"lista-avisos"}, P.alertas.slice(0,3).map(a=>el("li",{text:(a.nivel==="rojo"?"🔴 ":"🟡 ")+a.texto}))) : null));
  return out;
}

/* ---------------- 3.9zz12 · CANJES (influencers) ----------------
   Pedido de María (16/11): lo que sale de HB Lima / HB Palermo al depósito «Canjes influencers» de Contabilium, por mes, con el costo
   de cada producto. Florencia marca lo que devuelven (se descuenta del total). Descarga en PDF y Excel. */
const MES_CJ = m => { const [y,mm] = String(m).split("-"); return ["Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic"][Number(mm)-1]+" "+y; };
/* Anexo «Ventas sin stock» (ambiente de prueba, 19/11/2026). Página aparte de la misma dirección; la sesión se le pasa por
   postMessage solo a esta misma dirección (nunca por URL). El servidor decide los roles: María = Comercial + Administración;
   permiso «ventasstock» = Depósito Lima. No toca Contabilium ni planillas de la empresa. */
function vVentasStock(main){
  const fr = el("iframe",{src:"anexo-ventas-sin-stock.html?v="+encodeURIComponent(String(APP_V||"")),title:"Ventas sin stock (prueba)",style:"width:100%;height:calc(100vh - 170px);min-height:620px;border:1px solid #e5e7eb;border-radius:14px;background:#fff"});
  fr.addEventListener("load", ()=>{ try{ fr.contentWindow.postMessage({tipo:"hb-sesion", token:S.token, backend:BACKEND}, location.origin); }catch(e){} });
  main.append(el("p",{class:"hint",text:"Ambiente de prueba: lo que se cargue acá no cambia el stock ni Contabilium."}), fr);
}
async function vCanjes(main){
  const body = el("div",{class:"stack"}); main.append(body);
  let desde = null, hasta = null;
  const cargar = async ()=>{
    body.textContent=""; body.append(el("div",{class:"card empty"}, el("span",{class:"spin"})," Leyendo canjes…"));
    let D; try{ D = await apiS("canjesPanel", desde||"", hasta||""); }catch(e){ body.textContent=""; return body.append(el("div",{class:"card notice bad",text:msgErr(e)})); }
    desde = D.desde; hasta = D.hasta; body.textContent=""; pintarCanjes(body, D, (a,b)=>{ desde=a; hasta=b; cargar(); }, cargar);
  };
  cargar();
}
function pintarCanjes(body, D, cambiarRango, recargar){
  if (!document.getElementById("css-ped12")) document.head.append(el("style",{id:"css-ped12",text:".ped12{white-space:nowrap;font-size:13px}.ped12 th,.ped12 td{padding:6px 7px}.ped12 td:first-child button{padding:2px 4px;font-weight:600;text-align:left;white-space:nowrap}"}));
  const T = D.total, meses = D.mesesDisp.length ? D.mesesDisp : [D.hasta];
  const selD = el("select",{"aria-label":"Desde"}, meses.map(m=>el("option",{value:m,text:MES_CJ(m),selected:m===D.desde})));
  const selH = el("select",{"aria-label":"Hasta"}, meses.map(m=>el("option",{value:m,text:MES_CJ(m),selected:m===D.hasta})));
  const ir = el("button",{class:"btn sm",type:"button",text:"Ver"}); ir.onclick = ()=>{ let a=selD.value, b=selH.value; if (a>b) [a,b]=[b,a]; cambiarRango(a,b); };
  const bajar = fmt => { const b = el("button",{class:"btn sm",type:"button",text:"⬇️ "+(fmt==="pdf"?"PDF":"Excel")}); b.onclick = async ()=>{ spinBtn(b, fmt==="pdf"?"Armando el PDF…":"Armando el Excel…");
      try{ const X = await apiS("descargaCanjes", D.desde, D.hasta); await (fmt==="pdf" ? exportarPDF37(X) : exportarXLSX37(X)); }catch(e){ toast(e && e.message==="load" ? "No se pudo cargar el generador de archivos." : msgErr(e)); } unspin(b); }; return b; };
  body.append(el("div",{class:"card"},
    el("div",{class:"row"}, el("h2",{style:"margin:0",text:"🎁 Canjes · influencers"}), el("span",{class:"spacer"}), bajar("pdf"), bajar("xlsx")),
    el("div",{class:"row",style:"margin-top:8px"}, el("label",{class:"f"},"Desde",selD), el("label",{class:"f"},"Hasta",selH), ir),
    el("div",{class:"hkpis",style:"margin-top:10px"}, hk("Unidades", String(T.unidades), T.productos+" movimientos"), hk("Se llevaron", money(T.importe), "a costo"),
      hk("Devolvieron", money(T.devueltoImp), T.devueltas+" u validadas", T.devueltoImp?"pos":null), hk("Total", money(T.neto), "costo de lo que no volvió", "neg")),
    D.sinCosto ? el("p",{class:"notice warn",text:`${D.sinCosto} producto(s) sin costo en Contabilium (Productos y servicios): cuentan $ 0 hasta que se cargue.`}) : null,
    el("p",{class:"hint",text:"Fuente: Contabilium, movimientos de HB Lima / HB Palermo al depósito «Canjes influencers». Costo = costo interno del producto. Desde el 17/11 lo nuevo se detecta por diferencia de stock del depósito: completá quién se lo llevó; la devolución que sugiere Contabilium es orientativa."+(D.ultimaLectura?" Última lectura: "+fmtF(String(D.ultimaLectura).slice(0,10))+" "+String(new Date(D.ultimaLectura).toLocaleTimeString("es-AR",{hour:"2-digit",minute:"2-digit"}))+".":"")})));
  if (!D.meses.length) return body.append(el("div",{class:"card empty",text:"No hay canjes en este período."}));
  body.append(el("div",{class:"card"}, el("h3",{text:"Por mes"}), el("div",{class:"tablewrap"}, el("table",{class:"compact ped12"},
    el("thead",{}, el("tr",{}, ...["Mes","Unidades","Se llevaron","Devuelto","Total"].map((x,i)=>el("th",{class:i?"n":null,text:x})))),
    el("tbody",{}, D.meses.map(m=>el("tr",{}, el("td",{text:MES_CJ(m.mes)}), el("td",{class:"n",text:String(m.unidades)}), el("td",{class:"n",text:money(m.importe)}), el("td",{class:"n",text:m.devueltoImp?money(m.devueltoImp):"–"}), el("td",{class:"n",text:money(m.neto)}))),
      el("tr",{class:"tot"}, el("td",{text:"Total"}), el("td",{class:"n",text:String(T.unidades)}), el("td",{class:"n",text:money(T.importe)}), el("td",{class:"n",text:money(T.devueltoImp)}), el("td",{class:"n",text:money(T.neto)})))))));
  // Detalle por mes → por influencer, con la validación de devoluciones
  D.meses.forEach((m,ix)=>{
    const its = D.items.filter(i=>i.mes===m.mes), grupos = {};
    its.forEach(i=>{ (grupos[i.influencer||"—"] = grupos[i.influencer||"—"] || []).push(i); });
    const det = el("details",{class:"card",open:ix===0}, el("summary",{}, el("b",{text:MES_CJ(m.mes)}), ` · ${m.unidades} productos · total ${money(m.neto)}`));
    Object.entries(grupos).sort((a,b)=>b[1].reduce((s,x)=>s+x.importe,0)-a[1].reduce((s,x)=>s+x.importe,0)).forEach(([inf, L])=>{
      det.append(el("h4",{style:"margin:12px 0 4px",text:`${inf} · ${money(L.reduce((s,x)=>s+x.neto,0))}`}));
      L.forEach(i=>det.append(filaCanje(i, D.puedeValidar, recargar)));
    });
    body.append(det);
  });
}
function filaCanje(i, puede, recargar){
  const sel = el("select",{"aria-label":"Devueltas de "+i.producto,disabled:!puede}, Array.from({length:i.u+1},(_,k)=>el("option",{value:k,text:k===0?"No volvió":k===i.u&&i.u===1?"Volvió":"Volvieron "+k,selected:k===i.devuelto})));
  const est = el("span",{class:"hint",text:i.validadoPor?"✓ "+i.validadoPor:""});
  const guardar = async (dev, inf)=>{ est.textContent="Guardando…"; try{ const r = await apiS("canjesValidar", i.id, dev, inf); i.devuelto = r.devuelto; est.textContent="✓ guardado"; recargar(); }catch(e){ est.textContent=""; toast(msgErr(e)); } };
  sel.onchange = ()=>guardar(Number(sel.value), null);
  const sug = i.ctbDevuelto && i.ctbDevuelto!==i.devuelto && puede ? el("button",{class:"btn ghost sm",type:"button",text:`Contabilium registró que volvió ${i.ctbDevuelto} (orientativo) · usar`,onclick:()=>guardar(i.ctbDevuelto, null)}) : null;
  const nom = puede && (i.fuente==="auto" || !i.influencer) ? el("input",{type:"text",value:i.influencer||"",placeholder:"¿Quién se lo llevó?",style:"max-width:180px","aria-label":"Influencer"}) : null;
  if (nom) nom.onchange = ()=>{ if (nom.value.trim()!==(i.influencer||"")) guardar(null, nom.value.trim()); };
  return el("div",{class:"row",style:"gap:8px;padding:6px 0;border-top:1px solid var(--line,#e5e5ea);flex-wrap:wrap"},
    el("span",{style:"flex:1 1 220px;min-width:0"}, el("b",{text:i.producto}), el("span",{class:"hint",text:` · ${i.sku} · ${fmtF(i.fecha).slice(0,5)}${i.deposito?" · "+i.deposito:""}`})),
    el("span",{class:"mono",text:`${i.u} × ${i.sinCosto?"sin costo":money(i.costo)}`}), sel, sug, nom, est);
}

/* ---------------- 3.9zz14 · TRELLO PRODUCCIÓN (blindado) ----------------
   Muestra qué tarjetas de Trello tienen datos para corregir (la app usa el último dato bueno), avisos, tarjetas borradas y
   el historial de cambios. María conecta el tablero (solo lectura) y puede forzar una lectura. */
function cardTrello(R, recargar){
  const T = R.trello, cuerpo = el("div",{class:"stack"});
  const est = !T ? "sin conectar" : T.freno ? "⛔ en pausa" : T.error ? "⚠️ con error" : (T.revisar||T.confirmar) ? `⚠️ ${T.revisar||0} para corregir${T.confirmar?" · "+T.confirmar+" para confirmar":""}` : "✅ al día";
  const det = el("details",{class:"card"}, el("summary",{}, el("b",{text:"🧩 Trello"}), ` · ${est}${T&&T.ts?" · leído "+fmtF(String(T.ts).slice(0,10)).slice(0,5)+" "+new Date(T.ts).toLocaleTimeString("es-AR",{hour:"2-digit",minute:"2-digit"}):""}`), cuerpo);
  let cargado = false;
  det.addEventListener("toggle", async ()=>{ if (!det.open || cargado) return; cargado = true; cuerpo.append(el("p",{class:"hint"}, el("span",{class:"spin"})," Leyendo…"));
    try{ const D = await apiS("trelloPanel"); cuerpo.textContent=""; pintarTrello(cuerpo, D, recargar); }catch(e){ cuerpo.textContent=""; cuerpo.append(el("p",{class:"notice bad",text:msgErr(e)})); cargado = false; } });
  return det;
}
function pintarTrello(box, D, recargar){
  const S = D.sync;
  if (D.conectado) box.append(el("p",{class:"hint",text:`Tablero «${S.tablero||"?"}» · ${S.tarjetas} tarjetas · ${D.ots} en uso · solo lectura (la app nunca cambia Trello).`}));
  const accion = async (b, fn, args, txt)=>{ spinBtn(b,"…"); try{ await apiS(fn, ...args); toast(txt); recargar(true); }catch(e){ toast(msgErr(e)); } unspin(b); };
  if (S.freno) box.append(el("div",{class:"notice bad"}, "⛔ Lectura en pausa: "+S.freno+" No se aplicó nada: la app sigue con los datos de antes. Revisá el tablero; si el cambio fue a propósito (por ejemplo, otro tablero), aceptá la lectura.",
    D.maria ? (b=>{ b.onclick=()=>accion(b,"trelloAceptarLectura",[],"✅ Lectura aceptada"); return b; })(el("button",{class:"btn sm",type:"button",style:"margin-top:6px",text:"Aceptar esta lectura"})) : null));
  else if (S.error) box.append(el("p",{class:"notice warn",text:"⚠️ Última lectura con error: "+S.error+(S.fallos>1?` (${S.fallos} veces seguidas)`:"")+". La app sigue con los últimos datos buenos."}));
  // Para corregir (cuarentena)
  if (D.revisar.length) box.append(el("div",{}, el("h3",{text:`🛑 Para corregir · ${D.revisar.length}`}),
    el("p",{class:"hint",text:"Estas tarjetas tienen un dato imposible. Mientras no se corrijan, la app usa el último dato bueno (o no las usa, si nunca estuvieron bien)."}),
    D.revisar.map(r=>el("div",{class:"notice warn",style:"margin:6px 0"},
      el("b",{text:r.ot+" · "}), r.url ? el("a",{href:r.url,target:"_blank",rel:"noopener",text:r.titulo}) : r.titulo,
      el("span",{class:"hint",text:r.usaAnterior?" · se usa el dato anterior":" · todavía no se usa"}),
      el("ul",{style:"margin:6px 0 0 18px"}, r.problemas.map(p=>el("li",{}, `${p.txt} `, el("b",{text:"Qué hacer: "}), p.accion, el("span",{class:"pill",style:"margin-left:6px",text:p.sector}))))))));
  else if (D.conectado) box.append(el("p",{class:"notice ok",text:"✅ Ninguna tarjeta con datos imposibles."}));
  if (D.confirmar.length) box.append(el("div",{}, el("h3",{text:`✋ Esperan confirmación · ${D.confirmar.length}`}),
    el("p",{class:"hint",text:"En estas tarjetas algo BAJÓ o cambió de identidad (llegadas, OT, SKU, curva). Hasta que María confirme, la app sigue con el dato anterior. Si fue un error, se deshace en Trello y esto desaparece solo."}),
    D.confirmar.map(r=>el("div",{class:"notice warn",style:"margin:6px 0"}, el("b",{text:r.ot+" · "}), r.url ? el("a",{href:r.url,target:"_blank",rel:"noopener",text:r.titulo}) : r.titulo,
      el("ul",{style:"margin:6px 0 0 18px"}, r.problemas.map(p=>el("li",{text:p.txt}))),
      D.maria ? (b=>{ b.onclick=()=>accion(b,"trelloConfirmar",[r.cardId,"confirmar"],"✅ Cambio confirmado"); return b; })(el("button",{class:"btn sm",type:"button",text:"Confirmar el cambio"})) : null))));
  if (D.borradas.length) box.append(el("div",{class:"notice warn"}, "🗑️ Tarjetas borradas en Trello (la app conserva su último dato). Si fue un error, se pueden rearmar desde el respaldo diario; si la tarjeta no tenía que existir, María la descarta:",
    el("ul",{style:"margin:6px 0 0 18px"}, D.borradas.map(r=>el("li",{}, (r.ot||"")+" · "+r.titulo+" ", D.maria ? (b=>{ b.onclick=()=>accion(b,"trelloConfirmar",[r.cardId,"descartar"],"Tarjeta descartada"); return b; })(el("button",{class:"btn ghost sm",type:"button",text:"Descartar"})) : null)))));
  if (D.avisos.length) box.append(el("details",{}, el("summary",{text:`Avisos (no frenan nada) · ${D.avisos.reduce((a,x)=>a+x.avisos.length,0)}`}),
    el("ul",{}, D.avisos.flatMap(x=>x.avisos.map(p=>el("li",{}, el("b",{text:(x.ot||"")+" "}), p.txt+" ", el("span",{class:"hint",text:p.accion}), el("span",{class:"pill",style:"margin-left:6px",text:p.sector})))))));
  if (D.maria && D.log.length) box.append(el("details",{}, el("summary",{text:"Historial de cambios (últimos 40)"}),
    el("div",{class:"tablewrap"}, el("table",{class:"compact"}, el("thead",{}, el("tr",{}, ...["Cuándo","OT","Quién","Qué","Antes","Ahora"].map(x=>el("th",{text:x})))),
      el("tbody",{}, D.log.map(l=>el("tr",{}, el("td",{text:String(l.ts).slice(5,16).replace("T"," ")}), el("td",{text:l.ot}), el("td",{text:l.quien||"–"}), el("td",{text:l.campo}), el("td",{class:"mono",text:String(l.antes).slice(0,60)}), el("td",{class:"mono",text:String(l.despues).slice(0,60)}))))))));
  const fila = el("div",{class:"row descargas37",style:"margin-top:8px"});
  if (D.conectado){
    const bx = fmt => { const b = el("button",{class:"btn sm",type:"button",text:"⬇️ Llegadas para INGRESO · "+(fmt==="pdf"?"PDF":"Excel")}); b.onclick = async ()=>{ spinBtn(b,"Armando…");
      try{ const X = await apiS("descargaTrelloIngreso"); await (fmt==="pdf"?exportarPDF37(X):exportarXLSX37(X)); }catch(e){ toast(msgErr(e)); } unspin(b); }; return b; };
    fila.append(bx("xlsx"), bx("pdf"));
  }
  if (D.maria && D.conectado){ const b = el("button",{class:"btn sm",type:"button",text:"🔄 Leer Trello ahora"}); b.onclick = async ()=>{ spinBtn(b,"Leyendo Trello…");
    try{ const r = await apiS("trelloSincronizar"); toast(r.ok ? `✅ ${r.tarjetas} tarjetas · ${r.revisar} para corregir · ${r.cambios} cambios` : "⚠️ "+(r.freno||r.error)); recargar(true); }catch(e){ toast(msgErr(e)); } unspin(b); }; fila.append(b); }
  box.append(fila);
  if (D.maria) box.append(formTrello(D.conectado, recargar));
}
function formTrello(conectado, recargar){
  const key = el("input",{type:"password",autocomplete:"off",placeholder:"API key (32 caracteres)","aria-label":"API key de Trello"});
  const tk = el("input",{type:"password",autocomplete:"off",placeholder:"Token","aria-label":"Token de Trello"});
  const tab = el("input",{type:"text",autocomplete:"off",placeholder:"Enlace del tablero (trello.com/b/…)","aria-label":"Enlace del tablero"});
  const gen = el("a",{class:"btn ghost sm",target:"_blank",rel:"noopener",style:"display:none",text:"Generar token de SOLO LECTURA ↗"});
  key.oninput = ()=>{ const k = key.value.trim(); if (/^[a-f0-9]{32}$/i.test(k)) { gen.href = "https://trello.com/1/authorize?expiration=never&scope=read&response_type=token&name=Hey%20Blackk%20App&key="+k; gen.style.display=""; } else gen.style.display="none"; };
  const ok = el("button",{class:"btn sm",type:"button",text:"Conectar"});
  ok.onclick = async ()=>{ spinBtn(ok,"Probando…"); try{ const r = await apiS("conectarTrello", key.value, tk.value, tab.value); key.value=""; tk.value=""; toast("✅ Trello conectado: «"+r.tablero+"» (solo lectura)."); recargar(true); }catch(e){ toast(msgErr(e)); } unspin(ok); };
  return el("details",{open:!conectado,style:"margin-top:10px"}, el("summary",{text:conectado?"Cambiar la conexión con Trello":"Conectar el tablero de Trello"}),
    el("ol",{class:"hint"}, el("li",{text:"Con la cuenta dueña del tablero, entrá a trello.com/power-ups/admin, creá un Power-Up y copiá la API key."}),
      el("li",{text:"Pegala acá abajo y tocá «Generar token de SOLO LECTURA»: Trello te muestra el token; copialo."}), el("li",{text:"Pegá el token y el enlace del tablero y tocá Conectar. La clave queda guardada en el servidor y no se vuelve a mostrar."})),
    el("div",{class:"stack"}, key, gen, tk, tab, ok));
}
const CYB38 = { D:null, t:0 };
/* ===================== 3.8 · Finanzas Hey Blackk (planilla «Templete registro actividades» en Dropbox, solo lectura) =====================
   En pantalla: tarjetas, gráficos simples y Top 5. El detalle completo va en «Descargar Excel / PDF». */
const mesTxt = m => { const [y,mm] = String(m).split("-"); return ["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"][Number(mm)-1]+" "+y.slice(2); };
const mesLargo = m => { const [y,mm] = String(m).split("-"); return ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"][Number(mm)-1]+" "+y; };
const pctFin = (a,b) => b ? Math.round((a/b-1)*100) : null;
const vsTxt = (a,b) => { const p = pctFin(a,b); return p==null ? "" : `${p>=0?"▲ +":"▼ "}${p} % vs. promedio 3 meses`; };
async function vFinanzas(main){
  const body = el("div",{class:"stack"}); main.append(body);
  const cargar = async (forzar)=>{
    VOZ.detener(); body.textContent=""; body.append(el("div",{class:"card empty"}, el("span",{class:"spin"})," Leyendo la planilla financiera de Dropbox…"));
    let D; try{ D = await apiS("finanzasPanel", !!forzar); }catch(e){ body.textContent=""; return body.append(el("div",{class:"card notice bad",text:msgErr(e)})); }
    body.textContent=""; pintarFinanzas(body, D, cargar);
  };
  cargar(false);
}
function botonesDescargaFin(){
  const bx = el("button",{class:"btn sm",type:"button",text:"⬇️ Descargar Excel"}), bp = el("button",{class:"btn sm",type:"button",text:"⬇️ Descargar PDF"});
  const ir = async (b, fmt)=>{ spinBtn(b, fmt==="xlsx"?"Armando el Excel…":"Armando el PDF…");
    try{ const D = await apiS("descargaFinanzas"); await (fmt==="xlsx" ? exportarXLSX37(D) : exportarPDF37(D)); }
    catch(e){ toast(e && e.message==="load" ? "No se pudo cargar el generador de archivos. Revisá internet y probá de nuevo." : msgErr(e)); }
    unspin(b); };
  bx.onclick = ()=>ir(bx,"xlsx"); bp.onclick = ()=>ir(bp,"pdf");
  // 3.9zz · Botón propio (solo María): ventas de enero a hoy que faltan en el Templete, con su estructura y Fecha = hoy
  const bt = (typeof S!=="undefined" && S.user && /^maria$/i.test(String(S.user.legajo||""))) ? el("button",{class:"btn sm primary",type:"button",text:"📥 Ventas para cargar en el Templete (enero → hoy)"}) : null;
  if (bt) bt.onclick = async ()=>{ spinBtn(bt,"Armando el Excel…"); try{ const D = await apiS("descargaParaTemplete"); await exportarXLSX37(D); toast(`✅ ${D.resumen.facturas} facturas para cargar${D.resumen.revisar?` · ${D.resumen.revisar} para revisar antes`:""}.`); }catch(e){ toast(msgErr(e)); } unspin(bt); };
  return el("div",{class:"row descargas37"}, el("span",{class:"hint",text:"Todo el detalle para guardar o imprimir (meses, gastos por cuenta, semanas, canales, grandes cuentas y retiros):"}), bx, bp, bt);
}
/** Barras dobles por período (ingresos vs egresos). */
function barrasIE(L, etiqueta){
  const max = Math.max(1, ...L.map(x=>Math.max(x.ingresos, x.egresos)));
  return el("div",{class:"ie38",role:"img",tabindex:"0","aria-label":L.map(x=>`${etiqueta(x)}: ingresos ${moneyK(x.ingresos)}, egresos ${moneyK(x.egresos)}`).join("; ")},
    L.map(x=>el("div",{class:"ie-col"},
      el("div",{class:"ie-barras"}, el("i",{class:"ing",style:`height:${(x.ingresos/max*100).toFixed(1)}%`,title:"Ingresos "+moneyK(x.ingresos)}), el("i",{class:"egr",style:`height:${(x.egresos/max*100).toFixed(1)}%`,title:"Egresos "+moneyK(x.egresos)})),
      el("span",{class:"ie-res "+(x.ingresos-x.egresos>=0?"pos":"neg"),text:moneyK(x.ingresos-x.egresos)}),
      el("span",{class:"ie-lab",text:etiqueta(x)}))));
}
function barrasH(L, color){
  const max = Math.max(1, ...L.map(x=>x.monto));
  return el("div",{class:"bh38"}, L.map(x=>el("div",{class:"bh-fila"}, el("span",{class:"bh-n",text:x.nombre}), el("span",{class:"bh-b"}, el("i",{style:`width:${(x.monto/max*100).toFixed(1)}%;background:${color}`})), el("b",{class:"bh-v",text:moneyK(x.monto)}))));
}
const MESL = m => mesLargo(m).split(" ")[0];
const capi = t => String(t).replace(/^./,c=>c.toUpperCase());
/** «Normal» = promedio de los 3 meses anteriores. Devuelve palabras, no porcentajes sueltos. */
function vsNormal(a, b, gasto){
  const p = pctFin(a,b); if (p==null) return "";
  if (Math.abs(p) < 8) return "parecido a lo normal";
  return `${Math.abs(p)} % ${p>0?"más":"menos"} que lo normal`;
}
const COLOR_DEST = {ropa:"#7C3AED", empresa:"#2563EB", vender:"#0891B2", impuestos:"#64748B", socios:"#B45309", devol:"#DB2777", otros:"#94A3B8"};
/** Barra apilada «de cada $100 que entran». */
function barraCada100(L){
  const tot = L.reduce((a,x)=>a+(x.cada100||0),0), escala = Math.max(100, tot);
  return el("div",{class:"c100"},
    el("div",{class:"c100-barra",role:"img","aria-label":L.map(x=>`${x.nombre}: ${x.cada100} de cada 100 pesos`).join("; ")},
      L.filter(x=>x.cada100>0).map(x=>el("i",{style:`width:${(x.cada100/escala*100).toFixed(1)}%;background:${COLOR_DEST[x.grupo]||"#94A3B8"}`,title:`${x.nombre}: $${x.cada100}`})),
      tot>100 ? el("span",{class:"c100-100",style:`left:${(100/escala*100).toFixed(1)}%`,title:"Hasta acá llega lo que entró"}) : null),
    el("ul",{class:"c100-lista"}, L.map(x=>el("li",{}, el("i",{class:"dot",style:`background:${COLOR_DEST[x.grupo]||"#94A3B8"}`}),
      el("span",{text:x.nombre}), el("b",{text:x.cada100!=null?`$ ${x.cada100}`:"–"}), el("span",{class:"hint",text:moneyK(x.monto)})))),
    tot>100 ? el("p",{class:"notice warn",text:`Suman $ ${tot} de cada $ 100: se gastó más de lo que entró. La diferencia sale de la caja o de deudas.`}) : el("p",{class:"hint",text:`Quedan $ ${100-tot} de cada $ 100 como ganancia.`}));
}
function medidorVenta(vendido, necesario){
  const pct = necesario ? Math.round(vendido/necesario*100) : 0, ok = pct>=100;
  return el("div",{class:"medidor"}, el("div",{class:"med-barra",role:"img","aria-label":`Se vendió el ${pct} % de lo necesario`},
      el("i",{class:ok?"ok":"bad",style:`width:${Math.min(100,pct)}%`})),
    el("div",{class:"row med-txt"}, el("b",{text:`${pct} % de lo necesario`}), el("span",{class:"hint",text: ok?"✅ se llegó":"Faltó vender "+moneyK(necesario-vendido)})));
}
/** Solo María: conectar Contabilium pegando el Client ID y la API key (se validan y se guardan en el servidor; no quedan en el teléfono). */
function formContabilium(recargar){
  const id = el("input",{type:"text",autocomplete:"off",spellcheck:"false",placeholder:"Client ID (Mi cuenta → API)","aria-label":"Client ID de Contabilium"});
  const sec = el("input",{type:"password",autocomplete:"new-password",placeholder:"API key / Client Secret","aria-label":"API key de Contabilium"});
  const err = el("div",{class:"notice bad",hidden:true}), b = el("button",{class:"btn primary",type:"submit",text:"🔌 Conectar Contabilium"});
  return el("form",{class:"grid ctb38",onsubmit:async e=>{ e.preventDefault(); err.hidden=true; spinBtn(b,"Verificando con Contabilium…");
      try{ await apiS("conectarContabilium", id.value, sec.value); id.value=""; sec.value=""; toast("✅ Contabilium conectado (solo lectura)."); recargar(true); }
      catch(x){ unspin(b); sec.value=""; err.textContent=msgErr(x); err.hidden=false; } }},
    el("p",{class:"lead",text:"🔒 Conectar Contabilium (solo lo ves vos). En Contabilium: tu nombre → Configuración → API → Credenciales. Copiá y pegá los dos datos acá. Se verifican con Contabilium y se guardan en el servidor; no quedan en el teléfono."}),
    id, sec, err, b);
}
/** 3.9zv · Fecha de HOY en Argentina (aaaa-mm-dd): nunca la de UTC (después de las 21 h daba el día siguiente). */
function hoyAR39(){ return new Intl.DateTimeFormat("en-CA",{timeZone:"America/Argentina/Buenos_Aires"}).format(new Date()); }
/* ===== 3.9zz27 · Pedido de María (01/12): Finanzas más clara y sin tanto despliegue.
   Arriba, UNA tarjeta: qué entró, qué salió, qué le queda a la empresa, en qué se fue la plata, ventas por canal y (solo María) lo que deben las grandes cuentas.
   Mi cierre: sueldos en un solo punto y grandes cuentas con la regla de cada cuenta. ===== */
/** Misma regla que la pestaña Grandes cuentas: 50 % solo La Plata y Rosario (sin descontar dos veces); las demás, el saldo de la planilla de Ivana. */
function normGC27(G){
  if (!G || G._sinDoble) return G;
  (G.cuentas||[]).forEach(c=>{ if (c.imputaConSaldo && c.reglaDebe!=null){ c.debe = c.reglaDebe; c.imputaConSaldo = false; }
    if (!/plata|rosario/i.test(c.granCuenta) && c.ccSaldo!=null){ c.debe = Math.max(0, Math.round(c.ccSaldo)); c.aFavor = Math.max(0, -Math.round(c.ccSaldo)); } });
  G.debe = (G.cuentas||[]).reduce((a,c)=>a+(c.debe||0),0); G._sinDoble = true; return G;
}
const pct27 = (a,t) => t ? Math.round(a/t*100) : 0;
function barras27(L, total, color){
  const mx = Math.max(1, ...L.map(x=>x.monto));
  return el("div",{class:"bh38 r27-bars"}, L.map(x=>el("div",{class:"bh-fila"},
    el("span",{class:"bh-n",text:x.nombre}), el("span",{class:"bh-b"}, el("i",{style:`width:${Math.max(2,x.monto/mx*100).toFixed(1)}%;background:${x.color||color}`})),
    el("b",{class:"bh-v",text:`${moneyK(x.monto)}${total?` · ${pct27(x.monto,total)} %`:""}`}))));
}
const COL_CANAL27 = {"Web":"#2563EB","Grandes cuentas":"#7C3AED","Palermo":"#DB2777","Janette":"#0891B2","Lima":"#16A34A"};
/* 3.9zz35 · Pedido de María (30/12): Administración y Finanzas como DASHBOARD.
   Regla: lo que ENTRÓ = Contabilium (ventas de locales y web) + grandes cuentas (lo que pagaron); lo que SALIÓ = Templete. */
const COL35 = {"Palermo":"#DB2777","Lima":"#16A34A","Web":"#2563EB","Janette":"#0891B2","Grandes cuentas":"#7C3AED"};
const SECT_COL35 = ["#DC2626","#EA580C","#D97706","#CA8A04","#9333EA","#0EA5E9","#64748B"];
function svg35(tag, attrs, ...kids){ const n = document.createElementNS("http://www.w3.org/2000/svg", tag); Object.entries(attrs||{}).forEach(([k,v])=>n.setAttribute(k,v)); kids.flat().forEach(k=>{ if (k!=null) n.append(k); }); return n; }
const mM35 = n => (n==null||isNaN(n)) ? "–" : "$ "+(Math.abs(n)/1e6).toFixed(1).replace(".",",")+" M";
function dona35(partes, centro, sub){
  const tot = partes.reduce((a,x)=>a+Math.max(0,x.monto),0) || 1, r = 52, c = 2*Math.PI*r; let acc = 0;
  const s = svg35("svg",{viewBox:"0 0 140 140",class:"dona35",role:"img","aria-label":centro},
    svg35("circle",{cx:70,cy:70,r,fill:"none",stroke:"var(--line)","stroke-width":18}),
    ...partes.filter(x=>x.monto>0).map(x=>{ const l = c*x.monto/tot, a = svg35("circle",{cx:70,cy:70,r,fill:"none",stroke:x.color,"stroke-width":18,"stroke-dasharray":`${l.toFixed(2)} ${(c-l).toFixed(2)}`,"stroke-dashoffset":(-acc).toFixed(2),transform:"rotate(-90 70 70)"}); acc += l; return a; }),
    svg35("text",{x:70,y:68,"text-anchor":"middle","font-size":15,"font-weight":700,fill:"currentColor"}, centro),
    svg35("text",{x:70,y:86,"text-anchor":"middle","font-size":10,fill:"var(--muted)"}, sub||""));
  return s;
}
function leyenda35(partes, total){
  return el("div",{class:"ley35"}, partes.filter(x=>x.monto>0).map(x=>el("div",{class:"ley35-f"},
    el("i",{style:`background:${x.color}`}), el("span",{text:x.nombre}), el("b",{text:mM35(x.monto)}), el("span",{class:"hint",text:total?Math.round(x.monto/total*100)+" %":""}))));
}
function tendencia35(M, sel, onPick){
  const W = (window.innerWidth||800) < 600 ? 360 : 640, H = (window.innerWidth||800) < 600 ? 190 : 210, pl = 8, pr = 8, pt = 16, pb = 34, n = M.length, mx = Math.max(1, ...M.map(m=>Math.max(m.ent, m.sal))) * 1.1;
  const bw = (W-pl-pr)/n, y = v => pt + (H-pt-pb)*(1 - v/mx), s = svg35("svg",{viewBox:`0 0 ${W} ${H}`,class:"tend35",role:"img","aria-label":"Entró y salió por mes"});
  [0.25,0.5,0.75,1].forEach(f=>s.append(svg35("line",{x1:pl,x2:W-pr,y1:y(mx*f/1.1),y2:y(mx*f/1.1),stroke:"var(--line)","stroke-width":1})));
  M.forEach((m,i)=>{ const x0 = pl + i*bw, w = Math.min(28, bw*0.3), g = svg35("g",{class:"tend35-m"+(m.mes===sel?" on":""),tabindex:0,role:"button","aria-label":mesLargo(m.mes)});
    g.append(svg35("rect",{x:x0+2,y:pt-8,width:bw-4,height:H-pt-pb+8+26,rx:8,class:"tend35-bg"}),
      svg35("rect",{x:x0+bw/2-w-2,y:y(m.ent),width:w,height:Math.max(1,y(0)-y(m.ent)),rx:3,fill:"#16A34A"}),
      svg35("rect",{x:x0+bw/2+2,y:y(m.sal),width:w,height:Math.max(1,y(0)-y(m.sal)),rx:3,fill:"#DC2626"}),
      svg35("text",{x:x0+bw/2,y:H-16,"text-anchor":"middle","font-size":12,"font-weight":m.mes===sel?700:400,fill:"currentColor"}, capi(mesTxt(m.mes).split(" ")[0])),
      svg35("text",{x:x0+bw/2,y:H-3,"text-anchor":"middle","font-size":10.5,fill:m.ent-m.sal>=0?"#15803D":"#C81E1E"}, (m.ent-m.sal>=0?"+":"−")+mM35(m.ent-m.sal).replace("$ ","")));
    g.onclick = ()=>onPick(m.mes); g.onkeydown = e=>{ if (e.key==="Enter"||e.key===" "){ e.preventDefault(); onPick(m.mes); } };
    s.append(g); });
  return s;
}
function dashboard35(R, D){
  const mh = hoyAR39().slice(0,7), P = R.pagosMes30, EZ = (R.entro && R.entro.meses) || [], KP = R.kpis || [], maria = !!(D && D.maria), CP = R.completitud, S = R.simple || {};
  const M = (R.meses||[]).filter(m=>m.mes<=mh && (m.ingresos||m.egresos)).slice(-12).map(m=>({ mes:m.mes, ent:m.ingresos||0, sal:m.egresos||0, ret:m.retiros||0 }));
  if (!M.length) return null;
  const card = el("div",{class:"card db35"}), caja = el("div",{class:"stack"});
  let sel = (M.find(m=>m.mes===mh) || M[M.length-1]).mes;
  const pintar = () => {
    caja.textContent = "";
    const X = M.find(m=>m.mes===sel), i = M.indexOf(X), A = i>0 ? M[i-1] : null, enC = sel===mh, Z = EZ.find(z=>z.mes===sel), K = KP.find(k=>k.mes===sel), KA = A && KP.find(k=>k.mes===A.mes);
    const res = X.ent - X.sal, MA = A ? mesTxt(A.mes).split(" ")[0] : "";
    // el mes en curso está incompleto: no se compara con un mes cerrado
    const vs = (a,b) => { if (enC || !b) return ""; const p = Math.round((a-b)/b*100); return `${p>=0?"▲":"▼"} ${Math.abs(p)} % vs ${MA}`; };
    const tile = (k, v, s, cls) => el("div",{class:"kpi35 "+(cls||"")}, el("span",{class:"k",text:k}), el("b",{class:"num",text:v}), s?el("span",{class:"s",text:s}):null);
    const falta = enC && CP && CP.mes===sel && CP.cobertura!=null && CP.cobertura<90 && CP.falta>0 ? CP.falta : 0, est = res - falta;
    caja.append(el("div",{class:"kpis35"},
      tile("Entró", mM35(X.ent), enC ? "hasta hoy" : vs(X.ent, A&&A.ent), "in"),
      tile("Salió", mM35(X.sal), enC ? (falta ? `cargado el ${CP.cobertura} % de lo habitual` : "cargado hasta hoy") : vs(X.sal, A&&A.sal), "out"),
      tile(res>=0 ? (enC?"Queda por ahora":"Quedó") : (enC?"Falta por ahora":"Faltó"), mM35(Math.abs(res)), "entró menos salió", res>=0?"pos":"neg"),
      falta ? tile("Estimado a fin de mes", (est<0?"− ":"")+mM35(Math.abs(est)), "si se cargan los gastos habituales", est>=0?"est":"neg") : tile("Retiros de socios", mM35(X.ret), "ya incluidos en lo que salió", "ret")));
    if (falta) caja.append(el("p",{class:"notice warn db35-nota",text:`⏳ Todavía faltan cargar gastos de ${mesLargo(sel).split(" ")[0]}: cerca de ${mM35(falta)} (entre ${mM35(CP.min)} y ${mM35(CP.max)}, según los últimos 3 meses). «Queda por ahora» va a bajar.`}));
    // De dónde entró: la MISMA cuenta que el total (servidor, entroRegla_)
    let pE = null;
    if (Z){ const partes = ["Palermo","Lima","Web","Janette"].map(c=>({nombre:c, monto:(Z.canal||{})[c]||0, color:COL35[c]})).concat([{nombre:"Grandes cuentas", monto:Z.gcTotal||0, color:COL35["Grandes cuentas"]}]);
      const suma = partes.reduce((a,x)=>a+x.monto,0), dif = X.ent - suma, gcs = Object.keys(Z.gc||{}).map(k=>[k,Z.gc[k]]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]);
      if (Math.abs(dif) > Math.max(1000, X.ent*0.005)) partes.push({nombre:"Sin clasificar", monto:Math.abs(dif), color:"#94A3B8"});
      pE = el("div",{class:"pan35"}, el("h3",{text:"💵 De dónde entró"}), el("p",{class:"hint",text:"Locales y web: lo facturado en Contabilium, con IVA y menos notas de crédito. Grandes cuentas: lo que pagaron en el mes."}),
        el("div",{class:"pan35-c"}, dona35(partes, mM35(X.ent), "entró"), leyenda35(partes, X.ent)),
        gcs.length ? el("div",{class:"gc35"}, gcs.map(([k,v])=>el("span",{class:"chip35",text:`${k} ${mM35(v)}`}))) : null,
        Z.otros ? el("p",{class:"hint",text:`Aparte, sin sumar: ${mM35(Z.otros)} de movimientos de caja que no son ventas${(Z.otrosDet||[]).length?` (${Z.otrosDet.map(o=>o.que.toLowerCase()).join(", ")})`:""}.`}) : null); }
    // En qué salió: rubros + retiros = total
    let pS = null;
    if (P && P.meses){ const j = P.meses.indexOf(sel);
      if (j>=0){ const L = P.filas.filter(f=>!f.retiro).map(f=>({nombre:(ICO_SECT[f.sector]||"•")+" "+f.sector, monto:f.valores[j]||0})).filter(x=>x.monto>0).sort((a,b)=>b.monto-a.monto);
        const top = L.slice(0,7), resto = L.slice(7); if (resto.length) top.push({nombre:"• Resto ("+resto.length+")", monto:resto.reduce((a,x)=>a+x.monto,0)});
        if (X.ret) top.push({nombre:"👤 Retiros de socios", monto:X.ret});
        top.forEach((x,k)=>x.color = SECT_COL35[k%SECT_COL35.length]); const mx = Math.max(1,...top.map(x=>x.monto));
        pS = el("div",{class:"pan35"}, el("h3",{text:"💸 En qué salió"}), el("p",{class:"hint",text:"Gastos cargados que corresponden a este mes"}),
          el("div",{class:"bars35"}, top.map(x=>el("div",{class:"bar35"}, el("span",{class:"n",text:x.nombre,title:x.nombre}),
            el("span",{class:"b"}, el("i",{style:`width:${Math.max(2,x.monto/mx*100).toFixed(1)}%;background:${x.color}`})),
            el("b",{class:"num",text:mM35(x.monto)}), el("span",{class:"hint p",text:X.sal?Math.round(x.monto/X.sal*100)+" %":""}))))); } }
    caja.append(el("div",{class:"grid35"}, pE, pS));
    caja.append(el("div",{class:"pan35"}, el("div",{class:"row"}, el("h3",{style:"margin:0",text:"📅 Mes a mes"}), el("span",{class:"spacer"}),
        el("span",{class:"ley35-in"}, el("i",{style:"background:#16A34A"}), " Entró ", el("i",{style:"background:#DC2626"}), " Salió")),
      tendencia35(M.slice((window.innerWidth||800)<600?-6:-12), sel, m=>{ sel = m; pintar(); }), el("p",{class:"hint",text:"Tocá un mes para ver su tablero. Abajo de cada mes, lo que quedó."})));
    // Indicadores
    if (K){ const c = (t,v,s)=>el("div",{class:"ind35"}, el("span",{class:"k",text:t}), el("b",{class:"num",text:v}), s?el("span",{class:"s",text:s}):null), pc = (a,b)=>b?Math.round(a/b*100)+" %":"–", E = S.equilibrio, par = enC?" · parcial":"";
      caja.append(el("div",{class:"pan35"}, el("h3",{text:"📈 Indicadores"}),
        el("div",{class:"inds35"},
          c("Facturado", mM35(K.ventas), `${mM35(K.sinIva)} sin IVA`),
          c("Ticket promedio", money(K.ticket), `${K.ventasMin} ventas de locales y web`),
          c("Devoluciones", String(K.devolPct).replace(".",",")+" %", "notas de crédito sobre ventas"),
          c("Peso de grandes cuentas", K.gcPct+" %", "de lo facturado"),
          c("Compras y talleres", pc(K.costo,K.sinIva), "de las ventas sin IVA"+par),
          c("Resultado del mes", (K.operativo<0?"− ":"")+mM35(Math.abs(K.operativo)), "ventas sin IVA menos gastos, antes de retiros"+par),
          E ? c("Para no perder plata", mM35(E.necesario), K.ventas>=E.necesario?"ventas por mes · se llegó ✅":`ventas por mes · faltan ${mM35(E.necesario-K.ventas)}`) : null,
          maria && enC && R.cobranzas ? c("Nos deben", mM35(R.cobranzas.total), `${mM35(R.cobranzas.vencido)} vencido, según Contabilium`) : null,
          maria && enC && R.liquidez && R.liquidez.balance ? c("Cajas y bancos", R.liquidez.baseVieja ? "Sin dato" : mM35(R.liquidez.balance.dispTotal), R.liquidez.balance.dispTotal ? `último saldo cargado: ${mesLargo(R.liquidez.balance.mes).split(" ")[0]}, ${mM35(R.liquidez.balance.dispTotal)}` : "falta cargar el saldo") : null),
        el("p",{class:"hint",text:"El resultado usa las compras del mes, no el costo de la ropa vendida: sirve para ver la tendencia."}))); }
    if (maria && enC && CP && (CP.lista||[]).length) caja.append(el("details",{class:"pan35 det35b"}, el("summary",{text:`🧾 Gastos habituales que faltan cargar (${CP.lista.length})`}),
      el("div",{class:"tablewrap"}, el("table",{class:"compact t30"}, el("thead",{}, el("tr",{}, el("th",{text:"Cuenta"}), el("th",{class:"n",text:"Habitual"}), el("th",{class:"n",text:"Cargado"}), el("th",{class:"n",text:"Falta"}))),
        el("tbody",{}, CP.lista.map(x=>el("tr",{}, el("td",{text:x.cuenta}), el("td",{class:"n",text:moneyK(x.habitual)}), el("td",{class:"n",text:moneyK(x.cargado)}), el("td",{class:"n"}, el("b",{text:moneyK(x.falta)}))))))),
      el("p",{class:"hint",text:"Habitual: el valor del medio de los últimos 3 meses cerrados. No incluye China, retiros ni aguinaldo."})));
    if (maria && enC && (R.controles||[]).length){ const C = R.controles, ok = C.filter(x=>x.ok).length;
      caja.append(el("details",{class:"pan35 det35b"}, el("summary",{text:`🛡️ Controles automáticos: ${ok} de ${C.length} bien`}),
        el("ul",{class:"ctl35"}, C.slice().sort((a,b)=>a.ok-b.ok).map(x=>el("li",{}, el("span",{text:x.ok?"✅":x.grave?"🔴":"🟡"}), el("div",{}, el("b",{text:x.ok?x.que:"A revisar · "+x.que}), el("span",{class:"hint",text:x.detalle}))))))); }
  };
  card.append(el("div",{class:"row"}, el("h2",{style:"margin:0",text:"📊 Tablero de Finanzas"})), caja);
  pintar(); return card;
}
/* 3.9zz30 · Pedido de María (28/12): números claros y sin vueltas.
   · Ventas de cada mes por punto de venta (web incluida), tal cual Contabilium, sin esperar a que se cargue el Templete.
   · Lo que salió cada mes por rubro (Templete), con el detalle por cuenta al tocar el rubro. */
const PV30 = ["Palermo","Lima","Janette","Web","Grandes cuentas"];
function cardVentas30(R){
  let V = R.ventasMes30;
  if (!V || !V.length){ const FX = R.sectores && R.sectores.facturado; if (!FX) return null;   // datos guardados antes de 3.9zz30: los meses que había
    V = FX.meses.map((m,i)=>({ mes:m, total:FX.totalConIva[i]||0, canal:FX.filas.reduce((o,f)=>{ o[f.canal]=f.valores[i]||0; return o; },{}) })); }
  V = V.filter(m=>m.total || PV30.some(c=>m.canal[c]));
  if (!V.length) return null;
  const mh = hoyAR39().slice(0,7), cols = PV30.filter(c=>V.some(m=>m.canal[c]));
  const tot = c => V.reduce((a,m)=>a+(m.canal[c]||0),0), totAll = V.reduce((a,m)=>a+m.total,0);
  const filas = V.slice().reverse().map(m=>el("tr",{class:m.mes===mh?"cur30":""}, el("td",{class:"lab30",text:capi(mesLargo(m.mes).split(" ")[0])+(m.mes===mh?" (en curso)":"")}),
    ...cols.map(c=>el("td",{class:"n",text:m.canal[c]?moneyK(m.canal[c]):"–"})), el("td",{class:"n"}, el("b",{text:moneyK(m.total)}))));
  filas.push(el("tr",{class:"tot38"}, el("td",{class:"lab30",text:"Año "+V[0].mes.slice(0,4)}), ...cols.map(c=>el("td",{class:"n",text:moneyK(tot(c))})), el("td",{class:"n",text:moneyK(totAll)})));
  return el("div",{class:"card v30"}, el("h2",{text:"🏬 Ventas por mes y punto de venta"}),
    el("p",{class:"hint",text:"Contabilium · con IVA · menos notas de crédito. Grandes cuentas: acá, lo facturado; en «Entró», lo que pagaron."}),
    el("div",{class:"tablewrap"}, el("table",{class:"compact t30"},
      el("thead",{}, el("tr",{}, el("th",{text:"Mes"}), ...cols.map(c=>el("th",{class:"n",text:c})), el("th",{class:"n",text:"Total"}))),
      el("tbody",{}, filas))));
}
function cardPagos30(R){
  const P = R.pagosMes30; if (!P || !P.meses || !P.meses.length) return null;
  const M = P.meses.slice(-6), off = P.meses.length - M.length, mh = P.mesHoy;
  const cab = el("tr",{}, el("th",{text:"Rubro"}), ...M.map(m=>el("th",{class:"n",text:capi(mesTxt(m))+(m===mh?" *":"")})));
  const vals = L => L.slice(off);
  const body = el("tbody",{});
  P.filas.filter(f=>!f.retiro).forEach(f=>{
    const sub = f.cuentas.map(c=>el("tr",{class:"sub30",hidden:true}, el("td",{text:c.cuenta}), ...vals(c.valores).map(v=>el("td",{class:"n",text:v?moneyK(v):"–"}))));
    const tr = el("tr",{class:"rub30",tabindex:"0",role:"button","aria-expanded":"false"}, el("td",{class:"lab30"}, el("span",{class:"car30",text:"▸ "}), (ICO_SECT[f.sector]||"•")+" "+f.sector), ...vals(f.valores).map(v=>el("td",{class:"n",text:v?moneyK(v):"–"})));
    const tog = ()=>{ const ab = tr.getAttribute("aria-expanded")!=="true"; tr.setAttribute("aria-expanded", ab); tr.querySelector(".car30").textContent = ab?"▾ ":"▸ "; sub.forEach(x=>x.hidden=!ab); };
    tr.onclick = tog; tr.onkeydown = e=>{ if (e.key==="Enter"||e.key===" "){ e.preventDefault(); tog(); } };
    body.append(tr, ...sub); });
  body.append(el("tr",{class:"tot38"}, el("td",{class:"lab30",text:"Total gastos"}), ...vals(P.totales).map(v=>el("td",{class:"n",text:moneyK(v)}))));
  const ret = P.filas.find(f=>f.retiro);
  if (ret && ret.total) body.append(el("tr",{class:"ret30"}, el("td",{class:"lab30",text:"👤 Retiros de socios (aparte)"}), ...vals(ret.valores).map(v=>el("td",{class:"n",text:v?moneyK(v):"–"}))));
  return el("div",{class:"card p30"}, el("h2",{text:"💸 Lo que salió cada mes, por rubro"}),
    el("p",{class:"hint",text:"Templete · tocá un rubro para ver sus cuentas"+(M.includes(mh)?" · * mes en curso":"")}),
    el("div",{class:"tablewrap"}, el("table",{class:"compact t30"}, el("thead",{},cab), body)));
}
/* 3.9zz29 · Pedido de María (23/12): las cuentas corrientes de los mayoristas a la vista en Finanzas, con un desplegable por cliente
   que muestra su planilla tal cual (mismas columnas y filas) y se descarga en Excel o PDF: esa cuenta o todas. Solo lectura. */
function cardCtaCte29(){
  const sel = el("select",{"aria-label":"Elegí la cuenta corriente"}), caja = el("div",{class:"stack"}, el("div",{class:"skel28"}, el("span",{class:"spin28","aria-hidden":"true"}), el("span",{text:"Leyendo la planilla de cuentas corrientes…"})));
  const bx = el("button",{class:"btn primary",type:"button",text:"⬇️ Excel de esta cuenta"}), bp = el("button",{class:"btn",type:"button",text:"⬇️ PDF de esta cuenta"}), bt = el("button",{class:"btn",type:"button",text:"⬇️ Todas (Excel)"});
  const card = el("div",{class:"card cc28"}, el("div",{class:"row"}, el("h2",{style:"margin:0",text:"📒 Cuentas corrientes"}), el("span",{class:"spacer"}), sel), caja, el("div",{class:"row descargas37"}, bx, bp, bt));
  [bx,bp,bt,sel].forEach(x=>x.disabled=true);
  const plata = v => typeof v==="number" ? (v<0?"− ":"")+"$ "+Math.abs(Math.round(v)).toLocaleString("es-AR") : (v==null?"":String(v));
  let D = null;
  const una = h => Object.assign({}, D, {titulo:"Cuenta corriente · "+h.nombre+(h.cliente?" · "+h.cliente:""), archivo:"Cuenta-corriente-"+String(h.nombre).replace(/[^A-Za-z0-9ÁÉÍÓÚÑáéíóúñ]+/g,"-"), hojas:[h]});
  const ver = () => { caja.textContent = ""; const h = D.hojas[Number(sel.value)]; if (!h) return;
    const s = typeof h.saldo==="number" ? h.saldo : null;
    caja.append(el("div",{class:"hkpis"},
      hk("Saldo según la planilla", s==null?"–":plata(Math.abs(s)), h.estado + (h.nota?" · "+h.nota:""), s>0?"neg":s<0?"pos":""),
      hk("Movimientos", String(h.filas.length), h.filas.length ? "último: "+(h.filas[h.filas.length-1][0]||"sin fecha") : "")),
      el("div",{class:"tablewrap"}, el("table",{class:"compact cc29"},
        el("thead",{}, el("tr",{}, h.columnas.map((c,j)=>el("th",{class:(h.dinero||[]).includes(j)?"n":"",text:c})))),
        el("tbody",{}, h.filas.map(f=>el("tr",{}, f.map((v,j)=>el("td",{class:(h.dinero||[]).includes(j)?"n mono":"",text:(h.dinero||[]).includes(j)?plata(v===""?null:v):String(v??"")}))))))),
      el("p",{class:"hint",text:`Igual que la hoja «${h.nombre}» de «HeyBlackk - Cuentas Corrientes Mayoristas», modificada ${fechaHora(D.modificado)}.`})); };
  const bajar = async (b, fmt, todas) => { spinBtn(b, "Armando…");
    try{ const X = todas ? D : una(D.hojas[Number(sel.value)]); await (fmt==="xlsx" ? exportarXLSX37(X) : exportarPDF37(X)); toast("✅ Descargado"); }
    catch(e){ toast(e && e.message==="load" ? "No se pudo cargar el generador de archivos. Revisá internet y probá de nuevo." : msgErr(e)); } unspin(b); };
  bx.onclick = ()=>bajar(bx,"xlsx"); bp.onclick = ()=>bajar(bp,"pdf"); bt.onclick = ()=>bajar(bt,"xlsx",true);
  sel.onchange = ver;
  apiS("descargaCtaCte").then(R=>{ D = R; const L = D.hojas.map((h,i)=>[h,i]).filter(([h])=>h.nombre!=="Resumen");
    if (!L.length){ caja.textContent=""; caja.append(el("p",{class:"hint",text:"La planilla no tiene cuentas cargadas."})); return; }
    L.forEach(([h,i])=>{ const s = typeof h.saldo==="number" ? h.saldo : 0; sel.append(el("option",{value:String(i),text:`${h.nombre}${h.cliente?" · "+capi(String(h.cliente).toLowerCase().trim()):""} — ${s>0?"debe "+moneyK(s):s<0?"a favor "+moneyK(-s):"al día"}`})); });
    [bx,bp,bt,sel].forEach(x=>x.disabled=false); ver();
  }).catch(e=>{ if (/María y los dueños|PERM/i.test(msgErr(e))) card.remove(); else { caja.textContent=""; caja.append(el("p",{class:"notice warn",text:"No se pudo leer la planilla: "+msgErr(e)})); } });
  return card;
}
/** Estado del punto único de sueldos a partir de cada persona (validado solo si la app validó a todos). */
function estSue27(it){ const H = it._hijos, listo = h => h.estado==="validado"||h.estado==="marcado"||h.estado==="revisar";
  it.marcado = H.every(listo);
  it.estado = H.every(h=>h.estado==="validado") ? "validado" : H.some(h=>h.estado==="revisar") && H.every(listo) ? "revisar" : H.every(listo) ? "marcado" : "pendiente"; }
/** Mi cierre más corto: los sueldos van en UN punto (marcarlo marca todos) y las grandes cuentas con la regla de cada una. */
function cierreSimple27(L, R){
  if (L._s27) return L;
  const sue = L.items.filter(x=>x.grupo==="sueldos");
  if (sue.length > 1){
    const ok = sue.filter(x=>x.estado==="validado"||x.estado==="marcado"), falta = sue.filter(x=>!(x.estado==="validado"||x.estado==="marcado"));
    const nom = x => String(x.texto).replace(/^Sueldo · /,"");
    const it = { grupo:"sueldos", id:"sue:*", _hijos:sue, texto:`Sueldos de ${MESL(L.mes)} cargados en el Templete`,
      detalle: falta.length ? `${L.enCurso?"Se pagan a mes vencido: se cargan con Mes «"+L.mes.slice(2)+"». ":""}Faltan ${falta.length} de ${sue.length}: ${falta.map(nom).join(", ")}.` : `Los ${sue.length} cargados (${moneyK(L.totalSueldos)}).`,
      auto: sue.every(x=>x.estado==="validado") ? true : (L.enCurso ? null : false) };
    estSue27(it);
    L.items = [it].concat(L.items.filter(x=>x.grupo!=="sueldos"));
  }
  const G = normGC27(R.gcSS27);
  if (G) L.items = L.items.filter(x=>{ const m = /^Gran cuenta (.+?): cobrar lo exigible/.exec(x.texto||""); if (!m) return true;
    const c = G.cuentas.find(k=>k.granCuenta===m[1]); if (!c) return true;
    if (!c.debe){ return false; }
    if (!/plata|rosario/i.test(c.granCuenta)){ x.texto = `Gran cuenta ${c.granCuenta}: cobrar lo que debe`; x.detalle = `Debe ${moneyK(c.debe)} según la planilla de cuentas corrientes de Ivana (paga y se despacha).`; }
    return true; });
  if (G && L.enCurso) G.cuentas.filter(c=>/rosario/i.test(c.granCuenta) && c.debe && !L.items.some(x=>(x.texto||"").indexOf("Gran cuenta "+c.granCuenta+":")===0)).forEach(c=>
    L.items.push({ grupo:"cobranzas", id:"gc27:"+c.granCuenta, soloInfo:true, texto:`Gran cuenta ${c.granCuenta}: cobrar lo exigible`, detalle:`Debe hoy ${moneyK(c.debe)} (seña 50 % del pedido + 50 % de cada factura SS27). Se valida sola cuando pague.`, auto:null, estado:"pendiente" }));
  L.total = L.items.length; L._s27 = true; return L;
}
/* 3.9m · Pantalla compacta: arriba «Cómo venimos» (lo justo); el resto en pestañas. Lo que no tiene datos no se muestra. */
function pintarFinanzas(body, D, recargar){
  if (!D.conectado){
    body.append(el("div",{class:"card notice warn"}, el("b",{text:"El panel todavía no está conectado a la planilla."}),
      el("p",{text:"Falta autorizar una sola vez la conexión de solo lectura con Dropbox (la hace la administración). Apenas esté, acá se ve en palabras simples qué plata entró, qué salió, a dónde se fue y qué conviene hacer."})));
    return;
  }
  const R = D.resumen, U = R.ultimoCerrado, C = R.enCurso, P = R.promedio3, S = R.simple || {}, K = R.contabilium || {}, PR = R.productos;
  const bAct = el("button",{class:"btn sm",type:"button",text:"🔄 Actualizar"});
  bAct.onclick = ()=>{ spinBtn(bAct,"Leyendo la planilla…"); recargar(true); };
  body.append(el("div",{class:"row act36 act39m"},
    el("span",{class:"hint",text:`Datos al ${fechaHora(R.leida)}${S.ultimaCarga?" · último movimiento cargado "+fmtF(S.ultimaCarga):""}`}), el("span",{class:"spacer"}), D.todo && typeof botonTodo==="function" ? botonTodo(()=>recargar(false)) : null, bAct));   // 3.9zz10 · solo María
  const ba = barraSeccion(D.audio, "Administración y Finanzas"); if (ba) body.append(ba);
  // 3.9zw · Las alertas ROJAS (datos viejos, planilla que no se pudo leer, importes ilegibles) se muestran siempre arriba: antes no aparecían en ninguna pantalla
  const rojas = (R.alertas||[]).filter(a=>a.nivel==="rojo");
  if (rojas.length) body.append(el("div",{class:"card notice bad"}, el("b",{text:"🔴 Antes de usar estos números"}), el("ul",{class:"alertas-rrhh"}, rojas.map(a=>el("li",{text:a.texto})))));
  if (D.act && typeof estadoDatos==="function") body.append(estadoDatos(D.act));   // 3.9zz8 · qué fuentes están al día

  // 3.9zz27 · Pedido de María (01/12): una sola tarjeta clara (entró, salió, le queda, en qué se fue, ventas por canal, grandes cuentas). Lo demás, en las pestañas.
  // 3.9zz30 · Pedido de María (28/12): al frente, solo números claros: ventas por punto de venta (Contabilium), lo que salió por rubro (Templete) y las cuentas corrientes
  // 3.9zz35 · Pedido de María (30/12): todo como dashboard. Las tablas quedan abajo, plegadas, para el detalle.
  { const db = dashboard35(R, D); if (db) body.append(db);
    const cv = cardVentas30(R), cp = cardPagos30(R);
    if (cv || cp) body.append(el("details",{class:"card det35"}, el("summary",{text:"📋 Ver las tablas de detalle (ventas por punto de venta y gastos por rubro)"}), cv, cp)); }
  body.append(cardCtaCte29());   // si el servidor no lo permite (no es María ni dueño), la tarjeta se quita sola   // 3.9zz29 · cuentas corrientes de cada cliente, a la vista

  // ===== 2 · Pestañas =====
  const tabs = [
    D.maria && R.cierre && R.cierre.checklists ? ["cierre","✅ Mi cierre", ()=>tabCierre(R)] : null,   // 3.9zm · primero: la guía de trabajo
    D.maria && R.liquidez ? ["liq","💧 Liquidez y pagos", ()=>tabLiquidez39(R)] : null,
    D.maria && (R.gcSS27 || R.cobranzas || R.anticipos || R.cuentasCorrientes) ? ["gc","🤝 Grandes cuentas", ()=>tabGrandes(R)] : null,
    ["ventas","🛍️ Ventas y productos", ()=>tabVentas(R, PR, K)],
    // 3.9zm · «Cobranzas a validar» pasó adentro de Mi cierre, ordenada por pasos
    D.maria ? ["control","🔎 Control", ()=>tabControl(D, R, K, recargar)] : null].filter(Boolean);   // 3.9zz12 · el control del Templete es solo de María
  body.append(pestanas39("fin", tabs));
  if (!D.maria) sinTemplete(body);
}
/* 3.9zz12 · Pedido de María (16/11): a Thomas y a los dueños no les interesa nada del Templete (cargas, correcciones, controles).
   Para quien no es María se quita cada bloque que habla del Templete (también lo que se dibuja después, al cambiar de pestaña). */
function sinTemplete(root){
  if (root._stpl) return; root._stpl = 1;   // un solo observador por pantalla
  const limpiar = () => {
    root.querySelectorAll("details, li, p, .hk, .notice, .card, h3, span.hint").forEach(n=>{
      if (!n.isConnected || !/templete/i.test(n.textContent)) return;
      if (n.matches(".card") && !/templete/i.test((n.querySelector("h2,h3,summary")||{}).textContent||"")) return;   // la tarjeta queda; se quita solo la parte del Templete
      if (n.matches("h3")) { const c = n.closest(".card"); if (c) c.remove(); return; }
      if ([...n.querySelectorAll("details, li, p, .hk, .notice, span.hint")].some(x=>/templete/i.test(x.textContent))) return;   // se quita el pedazo más chico
      n.remove(); });
  };
  limpiar(); try{ new MutationObserver(()=>limpiar()).observe(root,{childList:true,subtree:true}); }catch(e){}
}
/** Pestaña Ventas: facturado por canal + lo más vendido (Palermo · SS27 · fuera de temporada) + Excel fuera de temporada. */
function tabVentas(R, PR, K){
  const out = [];
  if (K.configurado){
    const lista = L => el("ol",{class:"top5 prod38"}, L.map(x=>el("li",{}, el("b",{text:x.nombre||x.codigo}), ` · ${x.unidades} u`, el("span",{class:"hint",text:" · "+x.codigo}))));
    const bloque = (t, L, vacio) => el("div",{class:"prod39"}, el("h3",{text:t}), L && L.length ? lista(L.slice(0,5)) : el("p",{class:"hint",text:vacio}));
    const card = el("div",{class:"card"}, el("h2",{text:"🔥 Lo que más se vende"}));
    if (!PR) card.append(el("p",{class:"hint",text:"Todavía no se calculó: tocá «🔄 Actualizar» (o esperá a la actualización de las 10 h)."}));
    else {
      const ss27 = PR.ss27 || (PR.todos||[]).filter(x=>x.temporada==="SS27"), fuera = PR.fuera || (PR.todos||[]).filter(x=>x.temporada!=="SS27");
      card.append(el("p",{class:"hint",text:`Unidades vendidas del ${fmtF(PR.desde)} al ${fmtF(PR.hasta)} (Contabilium, ya restadas las devoluciones).`}),
        el("div",{class:"prod39-grid"},
          bloque("🏬 Palermo", PR.palermo, "Sin ventas de Palermo en la semana."),
          bloque("🌱 Temporada SS27", ss27, "Todavía no hay ventas de SS27 en la semana."),
          bloque("🍂 Fuera de temporada", fuera, "Sin ventas fuera de temporada en la semana.")));
    }
    const bx = el("button",{class:"btn primary",type:"button",text:"⬇️ Excel fuera de temporada"}), bpc = el("button",{class:"btn",type:"button",text:"⬇️ PDF"});
    const cyber = async (b, fmt)=>{ spinBtn(b,"Leyendo el stock de Contabilium… (puede tardar un minuto)");
      try{ if (!CYB38.D || Date.now()-CYB38.t > 600000){ CYB38.D = await apiS("descargaCyber"); CYB38.t = Date.now(); }
        await (fmt==="pdf" ? exportarPDF37(CYB38.D) : exportarXLSX37(CYB38.D)); }
      catch(e){ toast(e && e.message==="load" ? "No se pudo cargar el generador de archivos." : msgErr(e)); } unspin(b); };
    bx.onclick = ()=>cyber(bx,"xlsx"); bpc.onclick = ()=>cyber(bpc,"pdf");
    card.append(el("div",{class:"row descargas37"}, el("span",{class:"hint",text:"📋 Listado para liquidar: todo lo que no es SS27 y tiene stock (Palermo y Lima, precio, valor del stock y lo vendido en la semana)."}), bx, bpc));
    out.push(card);
  }
  // 3.9zz30 · Las ventas por canal pasaron al frente de Finanzas (tarjeta «Ventas por mes y punto de venta»).
  if (R.topClientes.length) out.push(el("div",{class:"card"}, el("h3",{text:"⭐ Los que más compraron en "+R.anio}), el("ol",{class:"top5"}, R.topClientes.slice(0,5).map(c=>el("li",{}, el("b",{text:c.nombre}), " · "+moneyK(c.monto))))));
  return out;
}
/** Pestaña La plata: mes a mes, a dónde se va, gastos, mercadería y retiros. */
/** Pestaña Grandes cuentas (solo María): temporada SS27 primero; cobranzas y el detalle, plegados. */
function tabGrandes(R){
  const out = [];
  // 3.9zz29 · Las cuentas corrientes pasaron al frente de Finanzas (tarjeta «📒 Cuentas corrientes»).
  { const cp = cardPlanPagos39(); if (cp) out.push(cp); }   // 3.9ze
  if (R.gcSS27 && R.gcSS27.cuentas.length){ const G = R.gcSS27;
    // 3.9zz25 · sin descontar dos veces el saldo a favor: «Hoy» = lo que pide la regla del 50 %
    if (!G._sinDoble){ G.cuentas.forEach(c=>{ if (c.imputaConSaldo && c.reglaDebe!=null){ c.debe = c.reglaDebe; c.imputaConSaldo = false; }
      if (!/plata|rosario/i.test(c.granCuenta) && c.ccSaldo!=null){ c.debe = Math.max(0, Math.round(c.ccSaldo)); c.aFavor = Math.max(0, -Math.round(c.ccSaldo)); } });   // 3.9zz25 · regla del 50 % solo La Plata y Rosario; demás: planilla de Ivana
      G.debe = G.cuentas.reduce((a,c)=>a+(c.debe||0),0); G._sinDoble = true; }
    const cab = el("tr",{}, ...["Gran cuenta","Pidió","Abonó","Falta pagar","Despachado","Hoy","Saldo cta. cte.","Falta enviar (planilla)"].map((t,i)=>el("th",{class:i?"n":"",text:t})));
    const filas = G.cuentas.map(c=>el("tr",{}, el("th",{scope:"row",text:c.granCuenta}), el("td",{class:"n",text:c.pedido?moneyK(c.pedido):"–"}),
      el("td",{class:"n",text:moneyK(c.abono)+(c.pct!=null?` · ${c.pct} %`:"")}), el("td",{class:"n"+(c.faltaPagar?" neg":""),text:c.pedido?moneyK(c.faltaPagar):"–"}),
      el("td",{class:"n",text:moneyK(c.facturado)}), el("td",{class:"n"+(c.debe?" neg":""),text:c.debe?"debe "+moneyK(c.debe):c.aFavor?"a favor "+moneyK(c.aFavor):"al día"}),
      el("td",{class:"n",text:c.ccSaldo==null?"–":c.ccSaldo<0?"a favor "+moneyK(-c.ccSaldo):c.ccSaldo>0?"debe "+moneyK(c.ccSaldo):"$ 0"}),
      el("td",{class:"n",text:c.pedidoU?`${Math.max(0,c.pedidoU-(c.entregadoU||0))} u`+(c.entregadoMonto!=null?` · ${moneyK(Math.max(0,(c.pedido||0)-c.entregadoMonto))}`:""):"–"})));
    filas.push(el("tr",{class:"tot38"}, el("th",{scope:"row",text:"Total"}), el("td",{class:"n",text:moneyK(G.pedido)}), el("td",{class:"n",text:moneyK(G.abono)+(G.pct!=null?` · ${G.pct} %`:"")}),
      el("td",{class:"n",text:moneyK(G.faltaPagar)}), el("td",{class:"n",text:moneyK(G.facturado)}), el("td",{class:"n",text:G.debe?"debe "+moneyK(G.debe):""}), el("td",{}), el("td",{})));
    const av = [].concat(...G.cuentas.map(c=>c.avisos.map(t=>c.granCuenta+": "+t)));
    out.push(el("div",{class:"card"}, el("div",{class:"row"}, el("h2",{style:"margin:0",text:"🤝 Temporada SS27"}), el("span",{class:"spacer"}), el("span",{class:"pill",text:"🔒 Solo vos"})),
      el("div",{class:"hkpis",style:"margin-top:10px"}, hk("Pidieron", moneyK(G.pedido)), hk("Abonaron", moneyK(G.abono), G.pct!=null?G.pct+" % del pedido":"", "pos"), hk("Falta que paguen", moneyK(G.faltaPagar), "", G.faltaPagar?"neg":"")),
      el("div",{class:"tablewrap"}, el("table",{class:"compact"}, el("thead",{},cab), el("tbody",{},filas))),
      av.length ? el("ul",{class:"ant38-av"}, av.map(t=>el("li",{text:"🟡 "+t}))) : el("p",{class:"hint",text:"✅ Contabilium y la planilla de cuentas corrientes coinciden."}),
      el("details",{class:"mas39"}, el("summary",{text:"¿De dónde sale cada columna?"}),
        el("p",{class:"hint",text:"Pidió = «Control ingreso Nueva temporada 27». Abonó = lo mayor entre Contabilium (lo aplicado a las facturas SS27 + los cobros «a cuenta» sin imputar) y los pagos SS27 de la planilla de cuentas corrientes. Despachado = facturas de Contabilium desde el 1/9. Debe hoy = seña del 50 % del pedido inicial + 50 % de lo SS27 de cada factura (Córdoba: lo SS27 despachado, sin seña) − lo abonado. Es la misma cuenta del Plan de pagos. La deuda anterior a SS27 y las notas de crédito abiertas se avisan aparte."}),
        el("p",{class:"hint",text:`Contabilium leído ${G.leida.contabilium?fechaHora(G.leida.contabilium):"–"} · planilla modificada ${G.leida.cuentaCorriente?fechaHora(G.leida.cuentaCorriente):"–"}.`}))));
  }
  // 3.9zi · «Lo que nos deben (todos los clientes)» se sacó: repetía lo de Cobranzas a validar y la descarga de Control.
  if (R.anticipos && R.anticipos.clientes.length){ const A = R.anticipos;
    out.push(el("details",{class:"card mas39"}, el("summary",{text:`💳 Anticipos cargados en el Templete · ${moneyK(A.total)}`}),
      el("div",{class:"ant38-lista"}, A.clientes.map(c=>el("div",{class:"ant38-cli"},
        el("div",{class:"row"}, el("b",{text:c.cliente}), el("span",{class:"spacer"}), el("span",{class:"hint",text:`${moneyK(c.anticipado)}${c.pedido?` de ${moneyK(c.pedido)} (${c.pct} %)`:""}`})),
        c.avisos.length ? el("ul",{class:"ant38-av"}, c.avisos.map(t=>el("li",{text:"🟡 "+t}))) : null)))));
  }
  if (R.cuentasCorrientes || R.ctaCteError){ const CC = R.cuentasCorrientes;
    const det = el("details",{class:"card mas39"}, el("summary",{text:"📒 Planilla de cuentas corrientes (de acá sale lo que pagó cada gran cuenta)"}));
    if (!CC) det.append(el("p",{class:"notice warn",text:"No se pudo leer la planilla: "+R.ctaCteError}));
    else {
      CC.cuentas.forEach(c=>det.append(el("p",{}, el("b",{text:c.granCuenta}), ` · ${c.estado==="a favor"?"a favor "+moneyK(-c.saldo):c.estado==="debe"?"debe "+moneyK(c.saldo):"saldado"} · último movimiento ${c.ultimo?fmtF(c.ultimo):"–"}`,
        c.avisos.length ? el("span",{class:"pill bad",text:` ${c.avisos.length} para revisar`}) : null)));
      const AJ = R.ajustesGC && (R.ajustesGC.detalle||[]).filter(x=>x.ajuste);   // 3.9zv · regla de caja: el «entró» de cada gran cuenta nunca supera lo que pagó
      if (AJ && AJ.length) det.append(el("p",{class:"notice",text:`Lo que entró se toma de lo que pagó cada cuenta, no de lo cargado en el Templete. Diferencias: ${AJ.map(x=>`${x.granCuenta} ${mesLargo(x.mes)}: en el Templete ${moneyK(x.templete)}, pagó ${moneyK(x.pagado)} (diferencia ${moneyK(Math.abs(x.ajuste))})`).join(" · ")}. Detalle en la descarga (hoja «Ajuste grandes cuentas»).`}));
      det.append(el("p",{class:"hint",text:`«${CC.archivo}», modificada ${fechaHora(CC.modificado)}. El detalle está en la descarga (hojas «Cuentas corrientes» y «Grandes cuentas SS27»).`}));
    }
    out.push(det);
  }
  return out;
}
const cardCorregir39 = av => el("div",{class:"card"}, el("h3",{text:"📋 Para corregir en el Templete"}),
  av.length ? el("ul",{class:"ant38-av"}, av.map(t=>el("li",{text:t}))) : el("p",{class:"hint",text:"✅ Nada pendiente: sin facturas faltantes ni repetidas."}));
/** Lista «Para corregir en el Templete» (Contabilium vs Templete). */
function avisosCorregir39(R){ const K = R.contabilium || {}, av = [];
  if (K.ok) (K.conciliacion||[]).forEach(c=>{
    if (c.montoFalta) av.push(`🧾 ${capi(mesLargo(c.mes))}: ${c.nFalta!=null?c.nFalta:c.faltaCargar.length} facturas por ${moneyK(c.montoFalta)} todavía no están en el Templete (ya se suman al panel).`);
    if (c.diferencias.length) av.push(`🟡 ${capi(mesLargo(c.mes))}: ${c.diferencias.length} facturas con importe distinto.`);
    if (c.noEnCtb.length) av.push(`🟡 ${capi(mesLargo(c.mes))}: ${c.noEnCtb.length} facturas del Templete no están en Contabilium.`);
    if (c.anuladas.length) av.push(`🟡 ${capi(mesLargo(c.mes))}: ${c.anuladas.length} facturas anuladas siguen como venta en el Templete.`); });
  const Dd = R.duplicados || {duplicados:[],mismoNumero:[]};
  if (Dd.duplicados.length) av.push(`🟡 ${Dd.duplicados.length} facturas cargadas dos veces en el Templete (${moneyK(Dd.montoDeMas)} de más).`);
  if (Dd.mismoNumero.length) av.push(`🟡 ${Dd.mismoNumero.length} números de factura repetidos con clientes distintos (error de tipeo).`);
  return av; }
const CIERRE_GR = {sueldos:["👥","Sueldos"], pagos:["💸","Pagos fijos del mes (el importe puede variar)"], templete:["📒","Templete: qué cargar o corregir"], cobranzas:["💰","Cobranzas pendientes"]};
const CIERRE_EST = {validado:["✅","Validado por la app","ok"], marcado:["☑️","Marcado por vos","ok"], revisar:["🟡","Marcado, pero la app todavía ve algo pendiente","warn"], pendiente:["⬜","Pendiente",""]};
/** 3.9p · Mi cierre de mes (solo María): checklist que se valida sola con los datos y con lo que vas marcando. */
function tabCierre(R){
  R.cierre.checklists.forEach(L=>cierreSimple27(L, R));   // 3.9zz27 · sueldos en un punto
  const LS = R.cierre.checklists, wrap = el("div",{class:"stack"}), segs = el("div",{class:"row seg38"}), caja = el("div",{class:"stack"});
  const hoyAR = new Intl.DateTimeFormat("en-CA",{timeZone:"America/Argentina/Buenos_Aires"}).format(new Date());
  let actual = Number(hoyAR.slice(8,10)) <= 10 ? LS[0].mes : LS[LS.length-1].mes;   // hasta el día 10 se muestra el cierre del mes anterior
  const pintar = ()=>{ caja.textContent=""; const L = LS.find(x=>x.mes===actual); [...segs.children].forEach(b=>b.setAttribute("aria-pressed", b.dataset.k===actual));
    const listos = L.items.filter(x=>x.estado==="validado"||x.estado==="marcado").length, pct = L.total ? Math.round(listos/L.total*100) : 0;
    caja.append(guiaCierre39(L, R), el("details",{class:"card mas39"}, el("summary",{text:"¿Cómo funciona Mi cierre?"}),
      el("p",{class:"hint",text:`${listos} de ${L.total} listos (${pct} %)${L.revisar?` · ${L.revisar} marcados con algo pendiente`:""} · sueldos cargados ${moneyK(L.totalSueldos)}${L.totalSueldosAnt?` (mes anterior ${moneyK(L.totalSueldosAnt)})`:""}.`}),
      L.alertasPago ? el("p",{class:"notice warn",text:`🔔 Faltan cargar ${L.alertasPago} pagos que cargás todos los meses, con Mes «${L.mes.slice(2)}». Están marcados abajo.`}) : null,
      el("p",{class:"hint",text:"✅ lo valida la app con los datos (Templete, Contabilium, cajas). ☑️ lo marcás vos. Si marcás algo que la app todavía ve pendiente, queda en 🟡 para revisar. Cada carga cuenta en el mes que dice su columna «Mes», no el día en que se cargó. Los pagos fijos pueden variar de importe: si están cargados, están bien."})));
    void listos; void pct;
    Object.keys(CIERRE_GR).forEach(g=>{ const I = L.items.filter(x=>x.grupo===g); if (!I.length) return;
      const ok = I.filter(x=>x.estado==="validado"||x.estado==="marcado").length;
      caja.append(el("details",{class:"card mas39 cierre39","data-g":g,open:ok<I.length||null}, el("summary",{}, el("b",{text:`${CIERRE_GR[g][0]} ${CIERRE_GR[g][1]}`}), el("span",{class:"hint",text:` · ${ok} de ${I.length}`})),
        el("ul",{class:"chk39"}, I.slice().sort((a,b)=>(a.estado==="validado")-(b.estado==="validado")).map(x=>{ const [ic,tt,cls] = CIERRE_EST[x.estado];
          const cb = el("input",{type:"checkbox","aria-label":x.texto, checked:x.estado==="validado"||x.marcado||null, disabled:x.estado==="validado"||x.soloInfo||null});
          cb.onchange = async ()=>{ cb.disabled = true;
            if (x._hijos){   // 3.9zz27 · el punto de sueldos marca (o desmarca) a cada persona; si una falla, se muestra cómo quedó
              let err = null;
              for (const h of x._hijos.filter(h=>h.estado!=="validado")){ try{ await apiS("cierreMarcar", L.mes, h.id, cb.checked); h.marcado = cb.checked; h.estado = cb.checked ? (h.auto===false?"revisar":"marcado") : "pendiente"; }catch(e){ err = e; break; } }
              estSue27(x); toast(err ? "No se pudo marcar a todos: "+msgErr(err)+" Probá de nuevo." : cb.checked ? "☑️ Sueldos marcados" : "Desmarcado"); pintar(); return; }
            try{ await apiS("cierreMarcar", L.mes, x.id, cb.checked); x.marcado = cb.checked; x.estado = cb.checked ? (x.auto===false?"revisar":"marcado") : "pendiente";
              toast(cb.checked ? (x.estado==="revisar" ? "🟡 Marcado. Ojo: la app todavía ve algo pendiente." : "☑️ Listo") : "Desmarcado"); pintar(); }
            catch(e){ cb.checked = !cb.checked; cb.disabled = false; toast(msgErr(e)); } };
          return el("li",{class:"chk39-"+x.estado}, el("label",{}, cb, el("span",{class:"chk39-t"}, el("b",{text:x.texto}), x.detalle?el("span",{class:"hint",text:" · "+x.detalle}):null)),
            el("span",{class:"pill "+cls,title:tt,text:ic})); }))));
    });
    // 3.9zl · lo que hay que corregir ya está, caso por caso, en «Cargas del Templete» (no se repite abajo)
  };
  LS.forEach(L=>{ const b = el("button",{class:"btn sm",type:"button","data-k":L.mes,text:capi(mesLargo(L.mes))+(L.enCurso?" (en curso)":"")}); b.onclick=()=>{ actual=L.mes; pintar(); }; segs.append(b); });
  wrap.append(segs, caja); pintar(); return [wrap, bloqueCobranzas39()];
}
/** Pestaña Control: Contabilium vs Templete, facturas repetidas, de dónde sale cada número, glosario y descargas. */
function tabControl(D, R, K, recargar){
  const out = [];
  if (D.maria && (!K.configurado || !K.ok)) out.push(el("div",{class:"card"}, formContabilium(recargar)));
  else if (K.configurado && !K.ok) out.push(el("p",{class:"card notice warn",text:"No se pudo leer Contabilium: "+(K.error||"error")+". El panel sigue con los datos del Templete."}));
  // Resumen del control: un renglón por mes
  if (R.controlMeses && R.controlMeses.meses && R.controlMeses.meses.length){ const CMx = R.controlMeses;
    const MOT = {faltaCargar:"facturas que faltan cargar en el Templete", grandesCuentas:"facturas a grandes cuentas (se cobran con anticipos)", cobradaAntes:"facturas de clientes que ya habían pagado (no se cuenta dos veces)", pagadaConAnticipo:"facturas pagadas con anticipos ya cargados",
      cargadaOtroMes:"facturas cargadas en el Templete en otro mes", deOtroMes:"cobros de facturas de otro mes", noEstaEnContabilium:"números del Templete que no existen en Contabilium (¿error de tipeo?)",
      importeDistinto:"importes distintos", repetidaEnTemplete:"facturas cargadas dos veces en el Templete", notasCreditoOtroMes:"notas de crédito de facturas de otro mes",
      sinNumeroFactura:"ventas del Templete sin número de factura", otroPuntoVenta:"ventas de otro punto de venta"};
    const filas = CMx.meses.slice().reverse().slice(0,6).map(r=>{ const ok = Math.abs(r.diferencia) < Math.max(10000, r.informe.conIva*0.005);
      const ks = Object.keys(r.motivos).filter(k=>Math.abs(r.motivos[k].monto)>=1000).sort((a,b)=>Math.abs(r.motivos[b].monto)-Math.abs(r.motivos[a].monto));
      return el("details",{class:"ctl39"}, el("summary",{}, el("b",{text:capi(mesLargo(r.mes))}), el("span",{text:` · facturado ${moneyK(r.informe.conIva)} · `}),
          el("span",{class:"pill "+(ok?"ok":""),text: ok?"✅ coincide":`${moneyK(Math.abs(r.diferencia))} explicados`})),
        ks.length ? el("ul",{class:"ant38-av"}, ks.slice(0,5).map(k=>el("li",{text:`${r.motivos[k].monto>0?"➕":"➖"} ${moneyK(Math.abs(r.motivos[k].monto))} · ${r.motivos[k].n} ${MOT[k]||k}`}))) : null,
        Math.abs(r.sinExplicar)>=1000 ? el("p",{class:"notice warn",text:`Quedan ${moneyK(Math.abs(r.sinExplicar))} sin explicar: revisalo en la descarga.`}) : null,
        (D.maria && !ok) ? detalleControl39(r.mes) : null); });
    out.push(el("div",{class:"card"}, el("h3",{text:"🔎 ¿Coincide el Templete con Contabilium?"}),
      el("p",{class:"hint",text:"Tocá un mes para ver qué explica la diferencia, factura por factura."}), ...filas));
  }
  // Facturas del mes en curso que faltan cargar + repetidas
  const av = [];
  if (K.ok) (K.conciliacion||[]).forEach(c=>{
    if (c.montoFalta) av.push(`🧾 ${capi(mesLargo(c.mes))}: ${c.nFalta!=null?c.nFalta:c.faltaCargar.length} facturas por ${moneyK(c.montoFalta)} todavía no están en el Templete (ya se suman al panel).`);
    if (c.diferencias.length) av.push(`🟡 ${capi(mesLargo(c.mes))}: ${c.diferencias.length} facturas con importe distinto.`);
    if (c.noEnCtb.length) av.push(`🟡 ${capi(mesLargo(c.mes))}: ${c.noEnCtb.length} facturas del Templete no están en Contabilium.`);
    if (c.anuladas.length) av.push(`🟡 ${capi(mesLargo(c.mes))}: ${c.anuladas.length} facturas anuladas siguen como venta en el Templete.`); });
  const Dd = R.duplicados || {duplicados:[],mismoNumero:[]};
  if (Dd.duplicados.length) av.push(`🟡 ${Dd.duplicados.length} facturas cargadas dos veces en el Templete (${moneyK(Dd.montoDeMas)} de más).`);
  if (Dd.mismoNumero.length) av.push(`🟡 ${Dd.mismoNumero.length} números de factura repetidos con clientes distintos (error de tipeo).`);
  if (!D.maria || !R.cierre) out.push(cardCorregir39(av));
  out.push(el("details",{class:"card fuentes39"}, el("summary",{text:"📌 ¿De dónde sale cada número?"}),
    el("ul",{class:"fuentes39-l"},
      el("li",{}, el("b",{text:"Facturado"}), ": Contabilium, con IVA y restadas las notas de crédito. Igual al informe «Ventas por punto de venta»."),
      el("li",{}, el("b",{text:"Entró / cobrado"}), ": locales y web, lo facturado en Contabilium (con IVA, menos notas de crédito); grandes cuentas, lo que pagaron según su planilla de cuentas corrientes. En todos los meses, incluido el que está en curso."),
      el("li",{}, el("b",{text:"Salió"}), ": el Templete, por el mes al que corresponde cada gasto."),
      el("li",{}, el("b",{text:"Nunca se suma dos veces"}), ": a una gran cuenta se le cuenta el pago, no la factura."),
      el("li",{}, el("b",{text:"Lima en Contabilium"}), " incluye la Web y las grandes cuentas (punto de venta 0005); acá van separadas."),
      el("li",{}, el("b",{text:"Grandes cuentas"}), ": lo facturado y lo que deben, de Contabilium; lo que pagaron, de la planilla de cuentas corrientes."),
      el("li",{}, el("b",{text:"Caja Palermo"}), ": los cierres de caja que se cargan en la app."))));
  out.push(el("details",{class:"card glos38"}, el("summary",{text:"📖 ¿Qué quiere decir cada palabra?"}),
    el("dl",{}, ...[["Entró","Las ventas de los locales y la web del mes, más lo que pagaron las grandes cuentas."],["Salió","Toda la plata que se pagó: talleres, telas, sueldos, alquileres, publicidad, impuestos y retiros."],
      ["Quedó / Faltó","Lo que entró menos lo que salió."],["Con IVA / sin IVA","Con IVA es lo que paga el cliente; el 21 % se le paga a ARCA."],
      ["Retiros de socios","Plata que se llevan los dueños: no es gasto del negocio, pero sale de la caja."],["Lo normal","El promedio de los 3 meses anteriores."],
      ["Mercadería sin vender","Lo que vale la ropa que está en los locales."]].flatMap(([t,d])=>[el("dt",{text:t}), el("dd",{text:d})]))));
  out.push(el("div",{class:"card"}, botonesDescargaFin(), el("p",{class:"hint",text:`${R.filas} movimientos leídos${R.fuera?` · ${R.fuera} afuera por fecha mal cargada`:""}. La app solo lee: no cambia nada de las planillas ni de Contabilium.`})));
  return out;
}

/* 3.9z · «Ver las facturas»: el detalle de cada motivo de la diferencia, factura por factura. Solo María y con su PIN (el servidor lo exige). */
const DETCTL39 = {};
function detalleControl39(mes){
  const box = el("div",{class:"detctl39"}), b = el("button",{class:"btn sm",type:"button",text:"🔒 Ver las facturas (con tu PIN)"});
  const pintar = R => { box.textContent = "";
    if (!R.motivos.length) return box.append(el("p",{class:"hint",text:"No hay diferencias para detallar en este mes."}));
    const hojas = [];
    R.motivos.forEach(m => { if (!m.items.length && Math.abs(m.monto) < 1000) return;
      const tb = el("tbody"); m.items.forEach(i => tb.append(el("tr",{}, el("td",{class:"mono",text:i.factura}), el("td",{text:i.cliente||"—"}), el("td",{class:"n",text:money(i.importe)}), el("td",{text:i.extra===""?"":(typeof i.extra==="number"?money(i.extra):i.extra)}))));
      if (!m.items.length) tb.append(el("tr",{}, el("td",{colspan:"4",class:"empty",text:"Sin detalle por factura para este motivo."})));
      box.append(el("details",{class:"card det39"}, el("summary",{}, el("b",{text:`${m.monto>0?"➕":"➖"} ${moneyK(Math.abs(m.monto))}`}), ` · ${m.n} · ${m.titulo}`),
        el("div",{class:"tablewrap"}, el("table",{class:"compact"}, el("thead",{}, el("tr",{}, ...["Factura","Cliente","Importe","Dato extra"].map((x,j)=>el("th",{class:j===2?"n":null,text:x})))), tb)),
        m.items.length < m.n ? el("p",{class:"hint",text:`Se muestran ${m.items.length} de ${m.n}.`}) : null));
      hojas.push({ nombre: m.titulo.slice(0,31), columnas:["Factura","Cliente","Importe","Dato extra"], dinero:[2], totales:[2], filas: m.items.map(i=>[i.factura, i.cliente, i.importe, i.extra]) }); });
    if (Math.abs(R.sinExplicar)>=1000) box.append(el("p",{class:"notice warn",text:`Quedan ${moneyK(Math.abs(R.sinExplicar))} sin explicar.`}));
    const D = { titulo:`Diferencias Templete vs Contabilium · ${mesLargo(R.mes)}`, archivo:`Diferencias_${R.mes}`, actualizado:new Date().toISOString(), generado:new Date().toISOString(), por:(S.user&&S.user.nombre)||"", hojas };
    const bx = el("button",{class:"btn sm",type:"button",text:"⬇️ Excel"}), bp = el("button",{class:"btn sm",type:"button",text:"⬇️ PDF"});
    bx.onclick = async ()=>{ spinBtn(bx,"Armando…"); try{ await exportarXLSX37(D); }catch(e){ toast(msgErr(e)); } unspin(bx); };
    bp.onclick = async ()=>{ spinBtn(bp,"Armando…"); try{ await exportarPDF37(D); }catch(e){ toast(msgErr(e)); } unspin(bp); };
    if (hojas.length) box.append(el("div",{class:"row descargas37"}, el("span",{class:"hint",text:"Este detalle:"}), bx, bp));
  };
  b.onclick = async ()=>{ spinBtn(b,"Buscando las facturas…");
    try{ const R = DETCTL39[mes] || (DETCTL39[mes] = await apiS("detalleControl", mes)); b.remove(); pintar(R); }
    catch(e){ toast(msgErr(e)); unspin(b); } };
  box.append(b); return box;
}

/* ===== 3.9za · Panorama para los dueños: claro y sin agobiar ===== */
const ICO_SECT = {"Talleres":"🧵","Telas e insumos":"🧶","Otros gastos de producción":"🏭","Logística y envíos":"🚚","Sueldos":"👥","Alquileres y locales":"🏠","Publicidad y comercial":"📣","Impuestos":"🏛️","Bancos, servicios y administración":"🏦","Otros":"📦","Importación (China)":"🚢"};

/* 3.9zb · «Cobranzas a validar» (solo María, con PIN): cada COT con saldo de Palermo 0001 y Janette 0007, cruzada con los cobros del
   Templete. La app NO carga nada en Contabilium: María registra el cobro allá y acá toca «Ya la cargué»; se confirma sola cuando
   Contabilium muestra la factura en cero. */
let COBVAL39 = null;
const COB_GRUPOS39 = [
  ["listo","✅ Listas para cargar","El Templete tiene el cobro: registralo en Contabilium y marcalo acá.","ok",true],
  ["dudoso","🟡 Para revisar","Hay un cobro posible, pero no coincide del todo: confirmá antes de cargar.","warn",true],
  ["sin_cobro","📞 Para gestionar con el cliente","No hay cobro en el Templete que las pague.","bad",true],
  ["marcada","⏳ Ya cargadas, esperando a Contabilium","Las marcaste; se confirman solas cuando Contabilium las muestre en cero.","",false]];
const fCob39 = d => d ? String(d).slice(8,10)+"/"+String(d).slice(5,7)+"/"+String(d).slice(2,4) : "—";
function tabCobranzas39(){
  const box = el("div",{class:"stack"});
  const intro = el("div",{class:"card"}, el("h2",{text:"💳 Cobranzas a validar · Palermo y Janette"}),
    el("p",{class:"lead",text:"Cada factura (COT) con saldo en Contabilium de Palermo (0001) y Janette (0007), cruzada con los cobros del Templete. La app no carga nada en Contabilium: vos registrás el cobro allá y acá tocás «Ya la cargué». Cuando Contabilium la muestre en cero, se confirma sola."}));
  const b = el("button",{class:"btn primary",type:"button",text:"🔒 Ver mis cobranzas (con tu PIN)"});
  const cont = el("div",{class:"stack"});
  const cargar = async (forzar, btn) => { spinBtn(btn, forzar ? "Leyendo Contabilium y el Templete (1 a 3 min)…" : "Buscando…");
    try{ COBVAL39 = await apiS("cobranzasValidar", !!forzar); b.remove(); pintarCob39(cont, recargar); }catch(e){ toast(msgErr(e)); unspin(btn); } };
  const recargar = btn => cargar(true, btn);
  b.onclick = () => cargar(false, b);
  intro.append(COBVAL39 ? el("span") : b); box.append(intro, cont);
  if (COBVAL39) pintarCob39(cont, recargar);
  return box;
}
function pintarCob39(cont, recargar){
  const R = COBVAL39; cont.textContent = "";
  const tot = e => { const L = R.lista.filter(x=>x.estado===e); return { n:L.length, monto:L.reduce((a,x)=>a+x.saldo,0) }; };
  const T = { listo:tot("listo"), dudoso:tot("dudoso"), sin_cobro:tot("sin_cobro"), marcada:tot("marcada") };
  const bA = el("button",{class:"btn sm",type:"button",text:"🔄 Leer de nuevo"}); bA.onclick = ()=>recargar(bA);
  cont.append(el("div",{class:"kpis"},
    kpi("Listas para cargar", moneyK(T.listo.monto), `${T.listo.n} ${T.listo.n===1?"factura":"facturas"}`, "ok"),
    kpi("Para revisar", moneyK(T.dudoso.monto), `${T.dudoso.n} ${T.dudoso.n===1?"factura":"facturas"}`, T.dudoso.n?"warn":""),
    kpi("Para gestionar", moneyK(T.sin_cobro.monto), `${T.sin_cobro.n} ${T.sin_cobro.n===1?"factura":"facturas"} sin cobro`, T.sin_cobro.n?"bad":""),
    kpi("Ya cargadas", String(T.marcada.n), T.marcada.n ? "esperando que Contabilium las lea en cero" : "todavía ninguna")));
  const loc = {}; R.lista.forEach(x=>{ const z = loc[x.local] = loc[x.local] || { n:0, saldo:0, v60:0 }; z.n++; z.saldo+=x.saldo; if ((x.dias||0)>60 && x.estado!=="marcada") z.v60+=x.saldo; });
  const nMix = R.lista.filter(x=>x.mixto).length;
  if (nMix) cont.append(el("p",{class:"notice ok",text:`🔀 ${nMix} ${nMix===1?"factura cobrada":"facturas cobradas"} en dos modalidades: una parte ya está en un recibo de Contabilium y falta cargar el saldo con el otro medio.`}));
  const pm = {}; let pmSin = 0; R.lista.filter(x=>x.estado==="listo").forEach(x=>{ if ((x.medios||[]).length){ x.medios.forEach(m=>{ pm[m.medio]=(pm[m.medio]||0)+m.monto; }); pmSin += x.medioSinDato||0; } else pmSin += x.saldo; });
  if (Object.keys(pm).length) cont.append(el("div",{class:"card"}, el("h3",{text:"💲 Listas para cargar, por medio de pago"}),
    el("div",{class:"medios39"}, Object.keys(pm).sort((a,b)=>pm[b]-pm[a]).map(k=>el("span",{class:"mchip39"}, `${ICO_MEDIO39[k]||"💲"} ${k} `, el("b",{text:moneyK(pm[k])}))),
      pmSin>0 ? el("span",{class:"mchip39 sin"}, "❔ Sin medio cargado ", el("b",{text:moneyK(pmSin)})) : null),
    pmSin>0 ? el("p",{class:"hint",text:"«Sin medio cargado»: en el Templete esos cobros no tienen el medio de pago (columna «Medio Pago» ni las cajas). Si lo completan allá, la app lo muestra sola."}) : null));
  cont.append(el("p",{class:"hint"}, Object.keys(loc).map(k=>`${k}: ${loc[k].n} con saldo por ${moneyK(loc[k].saldo)}${loc[k].v60?` (${moneyK(loc[k].v60)} con más de 60 días)`:""}`).join(" · "),
    ` · Leído de Contabilium el ${new Date(R.leida).toLocaleString("es-AR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})}. `, bA));
  // Filtros: local y búsqueda
  let fLoc = "", fTxt = "";
  const sel = el("select",{"aria-label":"Local"}, el("option",{value:"",text:"Palermo y Janette"}), el("option",{value:"Palermo",text:"Solo Palermo (0001)"}), el("option",{value:"Janette",text:"Solo Janette (0007)"}));
  const q = el("input",{type:"search",placeholder:"Buscar cliente o número…",autocomplete:"off"});
  const grupos = el("div",{class:"stack"});
  const pinta = () => { grupos.textContent = "";
    const ver = x => (!fLoc || x.local===fLoc) && (!fTxt || (x.cliente+" "+x.cot).toLowerCase().includes(fTxt));
    COB_GRUPOS39.forEach(([k,tit,ayuda,c,abierto])=>{ const L = R.lista.filter(x=>x.estado===k && ver(x)); if (!L.length) return;
      const lst = el("div",{class:"cobl39"}); L.slice(0,300).forEach(x=>lst.append(filaCob39(x, ()=>{ pintarCob39(cont, recargar); })));
      grupos.append(el("details",{class:"card det39",open:abierto&&k!=="sin_cobro"?"":null},
        el("summary",{}, el("b",{text:`${tit} · ${L.length}`}), ` · ${moneyK(L.reduce((a,x)=>a+x.saldo,0))}`),
        el("p",{class:"hint",text:ayuda}), lst,
        L.length>300 ? el("p",{class:"hint",text:`Se muestran 300 de ${L.length}: el resto está en el Excel.`}) : null)); });
    if (!grupos.children.length) grupos.append(el("p",{class:"card hint",text:"No hay facturas con esos filtros."})); };
  sel.onchange = ()=>{ fLoc = sel.value; pinta(); }; q.oninput = ()=>{ fTxt = q.value.trim().toLowerCase(); pinta(); };
  cont.append(el("div",{class:"row cobfil39"}, sel, q), grupos); pinta();
  if (R.confirmadas && R.confirmadas.length) cont.append(el("details",{class:"card det39"},
    el("summary",{}, el("b",{text:`✔️ Confirmadas por Contabilium · ${R.confirmadas.length}`}), " · últimos 30 días"),
    el("ul",{class:"lista39"}, R.confirmadas.slice(0,100).map(c=>el("li",{}, el("span",{class:"mono",text:c.cot}), ` · la marcaste el ${fCob39(String(c.ts).slice(0,10))}`, c.confirmada?` · Contabilium la mostró en cero el ${fCob39(String(c.confirmada).slice(0,10))}`:"")))));
  // Descargas
  const col = ["Estado","Local","Factura","Cliente","Fecha","Días","Total","Saldo","Cobro: fecha","Medio de pago","Cobro: importe","Fila Templete","En Contabilium","Qué hacer"];
  const est = Object.fromEntries(COB_GRUPOS39.map(g=>[g[0],g[1].replace(/^\S+\s/,"")]));
  const filas = L => L.map(x=>[est[x.estado], x.local, x.cot, x.cliente, fCob39(x.fecha), x.dias, x.total, x.saldo, x.cobro?fCob39(x.cobro.fecha):"", txtMedios39(x), x.cobro?x.cobro.monto:"", x.cobro?x.cobro.fila:"", [...(x.mixto?[`Dos modalidades: ${x.mixto.map(m=>m.medio+" "+m.monto+(m.estado==="falta"?" (falta cargar)":" (ya cargado)")).join(" + ")}`]:[]), x.reciboSuelto?`Recibo sin aplicar ${x.reciboSuelto.numero} por ${x.reciboSuelto.libre}: ${x.reciboSuelto.medios.map(m=>m.medio+" "+m.monto).join(" + ")}`:""].filter(Boolean).join(" · "), x.motivo]);
  const D = { titulo:"Cobranzas a validar · Palermo 0001 y Janette 0007", archivo:`Cobranzas_a_validar_${hoyAR39()}`, actualizado:R.leida, generado:new Date().toISOString(), por:(S.user&&S.user.nombre)||"",
    hojas: COB_GRUPOS39.map(([k,t])=>({ nombre:t.replace(/^\S+\s/,"").slice(0,31), columnas:col, dinero:[6,7,10], totales:[7], filas:filas(R.lista.filter(x=>x.estado===k)) })).filter(h=>h.filas.length) };
  const bx = el("button",{class:"btn sm",type:"button",text:"⬇️ Excel"}), bp = el("button",{class:"btn sm",type:"button",text:"⬇️ PDF"});
  bx.onclick = async ()=>{ spinBtn(bx,"Armando…"); try{ await exportarXLSX37(D); }catch(e){ toast(msgErr(e)); } unspin(bx); };
  bp.onclick = async ()=>{ spinBtn(bp,"Armando…"); try{ await exportarPDF37(D); }catch(e){ toast(msgErr(e)); } unspin(bp); };
  if (D.hojas.length) cont.append(el("div",{class:"row descargas37"}, el("span",{class:"hint",text:"Toda la lista:"}), bx, bp));
}
/* 3.9zc · Con qué se cobró: chips por medio (cobros mixtos incluidos) o la pista de la caja del día. */
const ICO_MEDIO39 = { "Efectivo":"💵", "Efectivo (dólares)":"💵", "Transferencia":"🏦", "Mercado Pago":"📱", "Tarjeta":"💳" };
const txtMedios39 = x => (x.medios||[]).length ? x.medios.map(m=>`${m.medio} ${money(m.monto)}`).join(" + ") + (x.medioSinDato>0?` + sin medio ${money(x.medioSinDato)}`:"") : (x.medioProbable ? `Probable ${x.medioProbable.medio} (${x.medioProbable.motivo})` : "Sin dato");
function medios39(x){
  const L = x.medios || [];
  if (L.length) return el("div",{class:"medios39"}, L.map(m=>el("span",{class:"mchip39",title:"Dato: "+m.fuente}, `${ICO_MEDIO39[m.medio]||"💲"} ${m.medio}`, L.length>1||x.medioSinDato>0?el("b",{text:" "+money(m.monto)}):null)),
    x.medioSinDato>0 ? el("span",{class:"mchip39 sin",text:`❔ Sin medio ${money(x.medioSinDato)}`}) : null,
    L.some(m=>m.fuente==="Contabilium") ? el("small",{class:"hint",text:"según Contabilium"}) : null);
  if (x.medioProbable) return el("div",{class:"medios39"}, el("span",{class:"mchip39 prob"}, `${ICO_MEDIO39[x.medioProbable.medio]||"💲"} Probable: ${x.medioProbable.medio}`), el("small",{class:"hint",text:" "+x.medioProbable.motivo}));
  if (!x.cobro) return null;
  const d = x.cajaDia;
  return el("div",{class:"medios39"}, el("span",{class:"mchip39 sin",text:"❔ Medio sin cargar en el Templete"}),
    d ? el("small",{class:"hint",text:` Caja de ese día: tarjetas ${moneyK(d.tarjetas)} · transferencia ${moneyK(d.transferencia)} · efectivo ${moneyK(d.efectivo)}`}) : null);
}
function filaCob39(x, repintar){
  const c = x.cobro;
  const bt = el("button",{class:"btn sm"+(x.estado==="marcada"?"":" primary"),type:"button",text:x.estado==="marcada"?"↩️ Desmarcar":"✅ Ya la cargué"});
  bt.onclick = async ()=>{ const marcar = x.estado!=="marcada";
    if (marcar && x.estado!=="listo" && !(await confirmar(`¿Ya registraste en Contabilium el cobro de ${x.cot} (${x.cliente}, saldo ${money(x.saldo)})?`,"Sí, ya la cargué"))) return;
    spinBtn(bt, marcar?"Guardando…":"Quitando…");
    try{ const r = await apiS("cobranzaMarcar", x.cot, marcar);
      if (marcar){ x.estadoCruce = x.estado; x.estado = "marcada"; x.marca = { ts:r.ts }; x.motivo = "La marcaste como cargada en Contabilium. Se confirma sola cuando Contabilium la muestre en cero."; toast(`${x.cot} marcada como cargada.`); }
      else { x.estado = x.estadoCruce || "sin_cobro"; delete x.marca; toast(`${x.cot} desmarcada.`); }
      repintar(); }
    catch(e){ toast(msgErr(e)); unspin(bt); } };
  return el("div",{class:"cobi39 cob39-"+x.estado},
    el("div",{class:"cobh39"}, el("span",{class:"mono",text:x.cot}), el("b",{class:"cobm39",text:money(x.saldo)})),
    el("div",{class:"cobc39"}, el("strong",{text:x.cliente||"—"}), ` · ${fCob39(x.fecha)} · `, el("span",{class:(x.dias||0)>60?"bad-t":null,text:`${x.dias==null?"—":x.dias} días`}), x.total!==x.saldo?` · factura de ${money(x.total)}`:""),
    c ? el("div",{class:"hint"}, `Templete: ${fCob39(c.fecha)} · ${money(c.monto)} · fila ${c.fila}`) : null,
    x.mixto ? el("div",{class:"recibo39"}, el("b",{text:`🔀 Cobrada en ${x.mixto.length} modalidades`}),
      el("div",{class:"medios39"}, x.mixto.map(m=>el("span",{class:"mchip39"+(m.estado==="falta"?" prob":"")}, `${ICO_MEDIO39[m.medio]||"💲"} ${m.medio} `, el("b",{text:money(m.monto)}), m.estado==="falta"?" · falta cargar":" · ya en Contabilium"))),
      el("small",{class:"hint",text:(x.ctbPagos||[]).map(r=>`Recibo ${r.numero} del ${fCob39(r.fecha)}`).join(" · ")})) : medios39(x),
    x.reciboSuelto ? el("div",{class:"recibo39 suelto"}, el("b",{text:`⚠️ Recibo sin aplicar en Contabilium: ${money(x.reciboSuelto.libre)}`}), ` · n.º ${x.reciboSuelto.numero} del ${fCob39(x.reciboSuelto.fecha)}`,
      x.reciboSuelto.medios.length ? el("div",{class:"medios39"}, x.reciboSuelto.medios.map(m=>el("span",{class:"mchip39"}, `${ICO_MEDIO39[m.medio]||"💲"} ${m.medio} `, el("b",{text:money(m.monto)})))) : null) : null,
    el("p",{class:"cobq39",text:x.motivo}), bt);
}
/* ===================== 3.9zm · Gráficos simples, Liquidez, guía de Mi cierre, cobranzas por pasos y llegadas tarde ===================== */
const CZM39 = { disp:"#0F766E", cred:"#2563EB", pas:"#DC2626", fci:"#7C3AED", pf:"#0891B2", ok:"#16A34A", warn:"#D97706", bad:"#DC2626", gris:"#94A3B8" };
const svgNS39 = "http://www.w3.org/2000/svg";
const sv39 = (tag, at, ...hijos) => { const n = document.createElementNS(svgNS39, tag); Object.entries(at||{}).forEach(([k,v])=>{ if (v!=null) n.setAttribute(k, v); }); hijos.flat().forEach(h=>{ if (h!=null) n.append(h); }); return n; };
/** Anillo de avance (0–100). */
function anillo39(pct, centro, color){
  const r = 26, c = 2*Math.PI*r, p = Math.max(0, Math.min(100, pct||0));
  return sv39("svg",{viewBox:"0 0 64 64",class:"anillo39",role:"img","aria-label":`${Math.round(p)} %`},
    sv39("circle",{cx:32,cy:32,r,fill:"none",stroke:"var(--line)","stroke-width":7}),
    sv39("circle",{cx:32,cy:32,r,fill:"none",stroke:color||(p>=100?CZM39.ok:p>=50?CZM39.warn:CZM39.bad),"stroke-width":7,"stroke-linecap":"round","stroke-dasharray":`${(c*p/100).toFixed(1)} ${c.toFixed(1)}`,transform:"rotate(-90 32 32)"}),
    sv39("text",{x:32,y:36,"text-anchor":"middle","font-size":centro&&String(centro).length>4?11:14,"font-weight":700,fill:"currentColor"}, centro!=null?String(centro):Math.round(p)+"%"));
}
/** Barra apilada horizontal con leyenda. */
function apilada39(partes, total){
  const tot = total || partes.reduce((a,x)=>a+Math.max(0,x.monto),0) || 1;
  return el("div",{class:"apil39"},
    el("div",{class:"apil39-b",role:"img","aria-label":partes.map(x=>`${x.nombre}: ${moneyK(x.monto)}`).join("; ")},
      partes.filter(x=>x.monto>0).map(x=>el("i",{style:`width:${(x.monto/tot*100).toFixed(1)}%;background:${x.color}`,title:`${x.nombre}: ${moneyK(x.monto)}`}))),
    el("ul",{class:"apil39-l"}, partes.map(x=>el("li",{}, el("i",{class:"dot",style:`background:${x.color}`}), el("span",{text:x.nombre}), el("b",{text:moneyK(x.monto)})))));
}
/** Líneas para pocas series y pocos puntos (meses). */
function lineas39(etiquetas, series){
  const W = 320, H = 150, pl = 8, pr = 8, pt = 10, pb = 22, vals = series.flatMap(s=>s.vals).filter(v=>v!=null), max = Math.max(1, ...vals), min = Math.min(0, ...vals);
  const x = i => pl + (etiquetas.length<2 ? (W-pl-pr)/2 : i*(W-pl-pr)/(etiquetas.length-1)), y = v => pt + (H-pt-pb)*(1-(v-min)/(max-min||1));
  const g = sv39("svg",{viewBox:`0 0 ${W} ${H}`,class:"lin39",role:"img","aria-label":series.map(s=>`${s.nombre}: ${s.vals.map((v,i)=>etiquetas[i]+" "+moneyK(v)).join(", ")}`).join(". ")});
  g.append(sv39("line",{x1:pl,x2:W-pr,y1:y(0),y2:y(0),stroke:"var(--line)"}));
  etiquetas.forEach((e,i)=>g.append(sv39("text",{x:x(i),y:H-6,"text-anchor":"middle","font-size":10,fill:"var(--muted)"}, e)));
  series.forEach(s=>{ const pts = s.vals.map((v,i)=>v==null?null:[x(i),y(v)]).filter(Boolean);
    g.append(sv39("polyline",{points:pts.map(p=>p.join(",")).join(" "),fill:"none",stroke:s.color,"stroke-width":2.5,"stroke-linejoin":"round"}));
    pts.forEach(p=>g.append(sv39("circle",{cx:p[0],cy:p[1],r:3,fill:s.color}))); });
  return el("div",{}, g, el("div",{class:"row leyenda"}, series.map(s=>el("span",{}, el("i",{class:"dot",style:`background:${s.color}`})," "+s.nombre))));
}
const semIdx39 = (v, bien, mal) => v==null ? "" : v>=bien ? "ok" : v>=mal ? "warn" : "bad";

/* ---------- Pestaña 💧 Liquidez y pagos (solo María) ---------- */
function tabLiquidez39(R){
  const L = R.liquidez, out = [];
  if (!L || L.error) return [el("div",{class:"card notice warn",text:"Todavía no hay datos de liquidez"+(L&&L.error?`: ${L.error}`:".")})];
  const CB = R.cobranzas, BAL = L.balances || (L.balance ? [L.balance] : []);
  const hoyAR = new Intl.DateTimeFormat("en-CA",{timeZone:"America/Argentina/Buenos_Aires"}).format(new Date()), mesHoy = hoyAR.slice(0,7), diaHoy = Number(hoyAR.slice(8,10));
  // 3.9zm3 · Selector de mes (y año): por defecto el mes en curso. Meses = los del Templete + los que tienen saldos en la hoja «cierre».
  const meses = [...new Set([].concat((R.meses||[]).map(m=>m.mes), BAL.map(b=>b.mes), [mesHoy]))].sort();
  const anios = [...new Set(meses.map(m=>m.slice(0,4)))];
  let anio = mesHoy.slice(0,4), mes = mesHoy;
  const wrap = el("div",{class:"stack"}), selA = el("div",{class:"row seg38"}), selM = el("div",{class:"row seg38 meses39"}), cuerpo = el("div",{class:"stack"});
  const pintarSel = () => { selA.textContent = ""; selM.textContent = "";
    if (anios.length > 1) anios.forEach(a=>{ const b = el("button",{class:"btn sm",type:"button",text:a,"aria-pressed":a===anio}); b.onclick=()=>{ anio=a; mes = meses.filter(m=>m.startsWith(a)).pop(); pintarSel(); pintarMes(); }; selA.append(b); });
    meses.filter(m=>m.startsWith(anio)).forEach(m=>{ const b = el("button",{class:"btn sm",type:"button",text:capi(MESL(m))+(m===mesHoy?" (en curso)":""),"aria-pressed":m===mes}); b.onclick=()=>{ mes=m; pintarSel(); pintarMes(); }; selM.append(b); }); };
  const pintarMes = () => { cuerpo.textContent = "";
    const B = BAL.find(b=>b.mes===mes), M = (R.meses||[]).find(x=>x.mes===mes), ult = BAL[BAL.length-1];
    const card = el("div",{class:"card"}, el("h2",{style:"margin:0 0 8px",text:`💧 ${capi(mesLargo(mes))}${mes===mesHoy?" · en curso":""}`}));
    const k = el("div",{class:"hkpis"});
    if (M) k.append(hk("💵 Entró", moneyK(M.ingresos), "Contabilium + pagos de grandes cuentas", "pos"), hk("💸 Salió", moneyK(M.egresos), M.retiros?`con ${moneyK(M.retiros)} de retiros`:"según el Templete", "neg"),
      hk(M.ingresos-M.egresos>=0?"✅ Quedó":"⚠️ Faltó", moneyK(Math.abs(M.ingresos-M.egresos)), "entró − salió", M.ingresos-M.egresos>=0?"pos":"neg"));
    if (B && B.dispTotal) k.append(hk("🏦 En cajas y bancos", moneyK(B.dispTotal), "saldo al cierre del mes", B.dispTotal>0?"pos":"neg"));   // 3.9zw · un mes sin saldo cargado no se muestra como «$ 0» en rojo
    if (mes===mesHoy && CB) k.append(hk("🤝 Nos deben hoy", moneyK(CB.total), `vencido ${moneyK(CB.vencido)}${CB.aCuentaDescontado?` · ya descontados ${moneyK(CB.aCuentaDescontado)} de cobros «a cuenta» sin imputar${CB.aCuentaLeida?` (lista del ${fmtF(String(CB.aCuentaLeida).slice(0,10))})`:""}`:""}`));
    card.append(k);
    if (B && (B.disp||[]).filter(x=>x.monto>0).length){ const pal = ["#0F766E","#14B8A6","#2563EB","#7C3AED","#0891B2","#B45309","#64748B","#DB2777"];
      card.append(el("p",{class:"k",style:"margin-top:12px",text:"Dónde está la plata"}), apilada39(B.disp.filter(x=>x.monto>0).map((x,i)=>({nombre:x.nombre, monto:x.monto, color:pal[i%pal.length]})))); }
    if (!B) card.append(el("p",{class:"notice warn",text:`El saldo de cajas y bancos de ${MESL(mes)} todavía no está en la hoja «cierre» del Templete${ult?` (el último cargado es ${MESL(ult.mes)} ${ult.mes.slice(0,4)})`:""}. Cuando se cargue, aparece acá solo.`}));
    if (!M && !B) card.append(el("p",{class:"hint",text:"Sin movimientos cargados en este mes."}));
    // 3.9zm4 · gráficos que siguen al mes elegido: semanas del mes (si hay) y el año con el mes marcado
    const sem = (R.semanas||[]).filter(w=>{ const fin = new Date(w.semana+"T12:00:00Z"); fin.setUTCDate(fin.getUTCDate()+6); return w.semana.slice(0,7)===mes || fin.toISOString().slice(0,7)===mes; });
    if (sem.length) card.append(el("p",{class:"k",style:"margin-top:14px",text:`Semana a semana · ${MESL(mes)}`}), barrasIE(sem, w=>"sem. "+fmtF(w.semana).slice(0,5)));
    const delAnio = (R.meses||[]).filter(x=>x.mes.slice(0,4)===mes.slice(0,4));
    if (delAnio.length > 1){ const g = barrasIE(delAnio, x=>mesTxt(x.mes).slice(0,3)), i = delAnio.findIndex(x=>x.mes===mes);
      if (i>=0 && g.children[i]) g.children[i].classList.add("sel39");
      card.append(el("p",{class:"k",style:"margin-top:14px",text:`Mes a mes · ${mes.slice(0,4)} (marcado: ${MESL(mes)})`}), g,
        el("div",{class:"row leyenda"}, el("span",{}, el("i",{class:"dot",style:"background:#16A34A"})," Entró"), el("span",{}, el("i",{class:"dot",style:"background:#DC2626"})," Salió"), el("span",{class:"hint",text:"Abajo: lo que quedó."}))); }
    cuerpo.append(card);
  };
  pintarSel(); pintarMes();
  if (anios.length>1) wrap.append(selA); wrap.append(selM, cuerpo); out.push(wrap);
  // 3 · Pagos que faltan: simple (día, qué, cuánto). Sin saldo corrido.
  if (L.proximos.length){
    const nom = p => { const [a,b] = String(p.nombre).split(" · "); return b ? [b, capi(a)] : [a, ""]; };
    const vencidos = L.proximos.filter(p=>p.dia && p.dia < diaHoy), prox7 = L.proximos.filter(p=>!p.dia || (p.dia>=diaHoy && p.dia<diaHoy+7));
    out.push(el("div",{class:"card"}, el("h3",{text:"🗓️ Pagos fijos que faltan este mes"}),
      el("div",{class:"hkpis"}, hk("Total", moneyK(L.proximosTotal), `${L.proximos.length} pagos`), vencidos.length ? hk("Ya pasó el día", String(vencidos.length), "¿se pagaron? cargalos", "neg") : null,
        hk("Próximos 7 días", moneyK(prox7.reduce((a,p)=>a+p.monto,0)), `${prox7.length} pagos`)),
      el("table",{class:"pagt39"}, el("tbody",{}, L.proximos.map(p=>{ const [t,s] = nom(p), pasado = p.dia && p.dia < diaHoy;
        return el("tr",{class:pasado?"pas39":null}, el("td",{class:"d",text:p.dia?String(p.dia):"–"}), el("td",{}, el("b",{text:t}), s?el("small",{class:"hint",text:" · "+s}):null, pasado?el("span",{class:"pill warn",text:"¿pagado?"}):null), el("td",{class:"n",text:moneyK(p.monto)})); }))),
      el("p",{class:"hint",text:"Día = cuando se paga normalmente. «¿pagado?»: ya pasó el día y no está en el Templete; si se pagó, cargalo. Importes estimados con lo pagado los últimos meses."})));
  }
  // 4 · Pagos adelantados
  out.push(el("div",{class:"card"}, el("h3",{text:"⏱️ Pagos hechos antes de lo habitual"}),
    L.adelantados.length ? el("div",{},
      el("p",{class:"lead",text:`${L.adelantados.length} ${L.adelantados.length===1?"pago se hizo":"pagos se hicieron"} 5 días o más antes del día en que se pagan siempre.`}),
      el("ul",{class:"adel39"}, L.adelantados.map(a=>el("li",{}, el("b",{text:a.nombre}), ` · ${moneyK(a.monto)} · pagado el ${fmtF(a.fecha)} (suele pagarse el día ${a.habitual}: ${a.diasAntes} días antes)`,
        el("small",{class:"hint",text:` · fila ${a.fila}`}))))) :
      el("p",{class:"hint",text:"✅ Ningún pago fijo se adelantó en los últimos dos meses."}),
    el("p",{class:"hint",text:"Se compara con el día en que se pagó el mismo concepto y proveedor en los meses anteriores (fecha de pago del Templete). Los sueldos a mes vencido no cuentan."})));
  // 5 · Proveedores
  if ((L.proveedores||[]).length) out.push(el("div",{class:"card"}, el("h3",{text:"🏭 A quién le pagamos más (últimos 3 meses)"}),
    el("div",{class:"bh38"}, L.proveedores.map(p=>{ const mx = L.proveedores[0].ult3||1;
      return el("div",{class:"bh-fila"}, el("span",{class:"bh-n",text:p.nombre}), el("span",{class:"bh-b"}, el("i",{style:`width:${(p.ult3/mx*100).toFixed(1)}%;background:#B45309`})),
        el("b",{class:"bh-v",text:moneyK(p.ult3)}), p.vs!=null && Math.abs(p.vs)>=15 ? el("span",{class:"pill "+(p.vs>0?"warn":"ok"),text:(p.vs>0?"+":"")+p.vs+" %"}) : null); })),
    el("p",{class:"hint",text:"El % compara con los 3 meses anteriores. Si sube mucho, conviene pedir plazo o precio, o repartir el pago en cuotas."})));
  // 6 · Poner a rendir
  const RD = L.rendir, T = L.tasas || {};
  if (false && (RD || T.fci || (T.plazoFijo||[]).length)){   // 3.9zz33 · Pedido de María (28/12): se quitó «Poner a rendir la plata»
    const opc = [].concat(T.fci?[{nombre:"FCI money market (rescate en el día)", tna:T.fci.tna, color:CZM39.fci}]:[], (T.plazoFijo||[]).map(p=>({nombre:`Plazo fijo 30 días · ${p.banco}`, tna:p.tna, color:CZM39.pf})));
    const mx = Math.max(1, ...opc.map(o=>o.tna));
    out.push(el("div",{class:"card"}, el("h3",{text:"📈 Poner a rendir la plata que no se usa"}),
      RD ? el("div",{class:"hkpis"}, hk("💤 Plata que podría rendir", moneyK(RD.libre), `cajas y bancos − pagos que faltan − colchón de 7 días (${moneyK(RD.colchon)})`, RD.libre?"pos":""),
        RD.fci ? hk("En un FCI rinde", moneyK(RD.fci.porMes)+" por mes", `TNA ${String(RD.fci.tna).replace(".",",")} % · se puede sacar cuando haga falta`, "pos") : null,
        RD.plazoFijo ? hk("En plazo fijo rinde", moneyK(RD.plazoFijo.porMes)+" por mes", `${RD.plazoFijo.banco} · TNA ${String(RD.plazoFijo.tna).replace(".",",")} % · queda inmovilizada 30 días`) : null) : null,
      opc.length ? el("div",{class:"bh38"}, opc.map(o=>el("div",{class:"bh-fila"}, el("span",{class:"bh-n",text:o.nombre}), el("span",{class:"bh-b"}, el("i",{style:`width:${(o.tna/mx*100).toFixed(1)}%;background:${o.color}`})), el("b",{class:"bh-v",text:`TNA ${String(o.tna).replace(".",",")} %`})))) : null,
      RD && RD.viejo ? el("p",{class:"notice warn",text:`⚠️ Estos números salen de los saldos de cajas y bancos de ${mesLargo(RD.base)} (hoja «cierre» del Templete), que no está al día: no sirven para decidir hoy. Actualizá la hoja «cierre» con los saldos del último mes.`})
        : RD && !RD.libre ? el("p",{class:"hint",text:`Con los saldos de ${mesLargo(RD.base)} no sobra plata para invertir: primero se cubren los pagos del mes y el colchón.`}) : null,
      el("p",{class:"hint",text:`Tasas del día de ${T.fuente||"fuente pública"}${T.fci?` (FCI: mediana de los fondos money market más grandes al ${fmtF(T.fci.fecha)})`:""}, leídas ${T.leida?fechaHora(T.leida):"–"}. Son informativas: no es una recomendación de inversión; antes de mover la plata, confirmá la tasa en el banco o la ALyC.`})));
  }
  return out;
}

/* ---------- Mi cierre: la guía de arriba ---------- */
function guiaCierre39(L, R){
  const grupo = g => { const I = L.items.filter(x=>x.grupo===g), ok = I.filter(x=>x.estado==="validado"||x.estado==="marcado").length; return { I, ok, falta: I.length-ok }; };
  const S = grupo("sueldos"), P = grupo("pagos"), T = grupo("templete"), CR = R.cobRes;
  const cobPend = CR ? (CR.sinImputar.n + CR.listo.n + CR.dudoso.n + CR.viejas.n) : 0;
  const listos = L.items.filter(x=>x.estado==="validado"||x.estado==="marcado").length, pct = L.total ? Math.round(listos/L.total*100) : 0;
  const ir = sel => ()=>{ const d = document.querySelector(sel); if (d){ if (d.tagName==="DETAILS") d.open = true; d.scrollIntoView({behavior:"smooth",block:"start"}); } };
  const pasos = [];
  const nS = S.I[0] && S.I[0]._hijos ? S.I[0]._hijos.filter(h=>!(h.estado==="validado"||h.estado==="marcado")).length : S.falta;   // 3.9zz27 · sueldos en un punto
  if (S.falta) pasos.push(["👥", `Cargá los sueldos en el Templete (${nS===1?"falta 1 persona":"faltan "+nS+" personas"})`, L.enCurso ? "Se pagan a mes vencido: cargalos con Mes «"+L.mes.slice(2)+"» cuando los pagues." : `Con Mes «${L.mes.slice(2)}» aunque los cargues hoy.`, ir('.cierre39[data-g="sueldos"]'), L.enCurso?"":"bad"]);
  if (P.falta) pasos.push(["💸", `Cargá ${P.falta} ${P.falta===1?"pago fijo":"pagos fijos"}`, "Alquileres, servicios, publicidad… El importe puede variar: con que esté cargado alcanza.", ir('.cierre39[data-g="pagos"]'), L.enCurso?"":"warn"]);
  if (T.falta) pasos.push(["📒", `Corregí ${T.falta} ${T.falta===1?"cosa":"cosas"} en el Templete`, "Facturas que faltan, importes distintos o cargadas dos veces: cada una dice qué fila tocar.", ir('.cierre39[data-g="templete"]'), "warn"]);
  if (CR){
    if (CR.sinImputar.n) pasos.push(["🧷", `Imputá ${CR.sinImputar.n} ${CR.sinImputar.n===1?"cobranza «a cuenta»":"cobranzas «a cuenta»"} en Contabilium (${moneyK(CR.sinImputar.monto)})`, "Son los recibos que Contabilium marca «pendientes de imputación». La app te dice a qué factura va cada uno.", ir("#cob39"), "bad"]);
    if (CR.listo.n) pasos.push(["✅", `Registrá ${CR.listo.n} ${CR.listo.n===1?"cobro":"cobros"} en Contabilium (${moneyK(CR.listo.monto)})`, "Ya están cobrados y cargados en el Templete: solo falta el recibo en Contabilium.", ir("#cob39"), "warn"]);
    if (CR.dudoso.n) pasos.push(["🔍", `Revisá ${CR.dudoso.n} ${CR.dudoso.n===1?"cobranza dudosa":"cobranzas dudosas"}`, "Hay un cobro posible pero no coincide del todo (importe o número).", ir("#cob39"), ""]);
    if (CR.viejas.n) pasos.push(["📞", `Reclamá ${CR.viejas.n} ${CR.viejas.n===1?"factura":"facturas"} de más de 60 días (${moneyK(CR.viejas.monto)})`, "No tienen ningún cobro registrado en ningún lado.", ir("#cob39"), "bad"]);
  }
  { const h = hoyAR39(); if (h >= "2026-11-20" && h <= "2026-12-18" && (L.mes==="2026-11" || L.mes==="2026-12"))   // 3.9zz27 · recordatorio del aguinaldo (vence el 18/12)
      pasos.push(["🎁", "Pagá el aguinaldo antes del viernes 18/12", "Mitad del mejor sueldo de julio a diciembre; proporcional para quien entró después. El cálculo por persona está en la planilla «HeyBlackk_Aguinaldo_dic-2026» (Drive).", null, "warn"]); }
  const anillos = [["Sueldos", S], ["Pagos fijos", P], ["Templete", T]].filter(([,g])=>g.I.length).map(([n,g])=>el("div",{class:"anil39"}, anillo39(g.I.length?g.ok/g.I.length*100:100, `${g.ok}/${g.I.length}`), el("small",{text:n})));
  if (CR) anillos.push(el("div",{class:"anil39"}, anillo39((CR.cerradasMes+cobPend) ? CR.cerradasMes/(CR.cerradasMes+cobPend)*100 : 100, `${CR.cerradasMes}/${CR.cerradasMes+cobPend}`), el("small",{text:"Cobranzas"})));
  return el("div",{class:"card guia39"},
    el("div",{class:"row"}, anillo39(pct), el("div",{style:"flex:1;min-width:180px"}, el("span",{class:"k",text:"🧭 Tu guía"}),
      el("h2",{style:"margin:2px 0",text:`Cierre de ${mesLargo(L.mes)}${L.enCurso?" (en curso)":""}`}),
      el("p",{class:"lead",style:"margin:0",text: pasos.length ? `Te ${pasos.length===1?"queda 1 paso":"quedan "+pasos.length+" pasos"}. Empezá por el primero:` : "🎉 No queda nada pendiente."})),
      el("span",{class:"pill",text:"🔒 Solo vos"})),
    el("div",{class:"anils39"}, anillos),
    pasos.length ? el("ol",{class:"pasos39"}, pasos.map(([ic,t,d,fn,c],i)=>el("li",{class:c?"p39-"+c:null}, el("span",{class:"p39-n",text:String(i+1)}),
      el("div",{class:"p39-t"}, el("b",{text:`${ic} ${t}`}), el("span",{class:"hint",text:d})), fn ? el("button",{class:"btn sm",type:"button",text:"Ir →",onclick:fn}) : null))) : null,
    CR && CR.cerradasMes ? el("p",{class:"hint",text:`✔️ Este mes Contabilium ya confirmó ${CR.cerradasMes} ${CR.cerradasMes===1?"cobranza":"cobranzas"} que cerraste.`}) : null,
    CR ? el("p",{class:"hint",text:`Cobranzas según la lectura de Contabilium del ${fechaHora(CR.leida)}.`}) : null);
}

/* ---------- Cobranzas por pasos (dentro de Mi cierre) ---------- */
const PASOS_COB39 = [   // 3.9zy · cada paso dice DÓNDE se hace (Contabilium o Templete) y qué NO hay que tocar
  ["imputar","1 · Imputar","🧷 Imputar (solo en Contabilium)","DÓNDE: solo en Contabilium. QUÉ: la plata ya entró y el recibo ya existe, pero quedó «a cuenta» (sin factura). Entrá a Contabilium → Ventas → Cobranzas → «Aplicar cobranzas a cuenta», elegí el recibo, tildá la factura que te indicamos y guardá. NO cargues una cobranza nueva. Si el cobro tampoco figura en el Templete, cargalo ahí también. Al terminar tocá «Ya lo imputé» (recibos) o «Ya la cargué» (facturas)."],
  ["registrar","2 · Cargar cobranza","✅ Cargar la cobranza en Contabilium","DÓNDE: solo en Contabilium. QUÉ: el cobro ya está en el Templete pero en Contabilium la factura sigue impaga. Hacé una cobranza nueva (recibo) en Contabilium para esa factura, con el medio de pago que figura. NO toques el Templete. Al terminar tocá «Ya la cargué»."],
  ["revisar","3 · Revisar","🔍 Revisar (Templete o Contabilium, según el motivo)","DÓNDE: depende del motivo de cada una. Si el importe, el cliente o el número de factura están mal en el Templete → corregí la fila del Templete. Si el Templete está bien → cargá la cobranza en Contabilium como en el paso 2."],
  ["reclamar","4 · Reclamar","📞 Sin ningún cobro (ni Templete ni Contabilium)","Si el cliente NO pagó: reclamale el pago (no cargues nada). Si SÍ pagó: primero cargá el cobro en el Templete y después la cobranza en Contabilium."],
  ["marcadas","Marcadas","☑️ Ya las marcaste","No hay que hacer nada más: se confirman solas cuando Contabilium las lea en cero (la lectura es diaria, o tocá «Leer de nuevo»)."]];
function pasoDe39(x){ if (x.estado==="marcada") return "marcadas"; if (x.reciboSuelto) return "imputar"; if (x.estado==="listo") return "registrar"; if (x.estado==="dudoso") return "revisar"; return "reclamar"; }
function filaRec39(r, marcado, repintar){
  const b = el("button",{class:"btn sm"+(marcado?"":" primary"),type:"button",text:marcado?"↩️ Desmarcar":"🧷 Ya lo imputé"});
  b.onclick = async ()=>{ spinBtn(b, marcado?"Quitando…":"Guardando…");
    try{ await apiS("cobranzaMarcar", "REC:"+r.numero, !marcado); if (!marcado) COBVAL39.recibosMarcados[r.numero] = { ts:new Date().toISOString() }; else delete COBVAL39.recibosMarcados[r.numero];
      toast(marcado ? "Desmarcado." : `Recibo ${r.numero} marcado: se confirma solo cuando Contabilium lo muestre imputado.`); repintar(); }
    catch(e){ unspin(b); toast(msgErr(e)); } };
  return el("div",{class:"cobi39 rec39"+(marcado?" cob39-marcada":"")},
    el("div",{class:"cobh39"}, el("span",{class:"mono",text:"Recibo "+r.numero}), el("b",{class:"cobm39",text:money(r.libre)})),
    el("div",{class:"cobc39"}, el("strong",{text:r.cliente||"—"}), ` · ${fCob39(r.fecha)} · ${r.dias==null?"—":r.dias} días`, r.parcial?` · recibo de ${money(r.importe)} (una parte ya está imputada)`:""),
    (r.medios||[]).length ? el("div",{class:"medios39"}, r.medios.map(m=>el("span",{class:"mchip39"}, `${ICO_MEDIO39[m.medio]||"💲"} ${m.medio} `, el("b",{text:money(m.monto)})))) : null,
    el("p",{class:"cobq39"}, el("b",{text:r.sugerencia==="exacta"?"👉 ":r.sugerencia==="anticipo"?"💡 ":"👉 "}), r.accion),
    (r.facturas||[]).length ? el("div",{class:"facs39"}, el("span",{class:"hint",text:"Facturas abiertas del cliente: "}),
      r.facturas.map(f=>el("span",{class:"mchip39"+(r.aplicarA.includes(f.cot)?" sug":""),title:fCob39(f.fecha)}, el("span",{class:"mono",text:f.cot}), " ", el("b",{text:money(f.saldo)})))) : null,
    marcado ? el("p",{class:"hint",text:"☑️ Lo marcaste como imputado: se confirma solo en la próxima lectura de Contabilium."}) : null, b);
}
function diagnosticoCob39(D){
  if (!(D||[]).length) return el("div",{class:"card notice ok",text:"🩺 Sin problemas de carga detectados en las cobranzas."});
  return el("div",{class:"card diag39"}, el("h3",{text:"🩺 Qué está fallando en las cobranzas (y cómo evitarlo)"}),
    el("div",{class:"diag39-l"}, D.map(d=>el("details",{class:"diag39-i "+(d.nivel||"")},
      el("summary",{}, el("b",{text:d.titulo}), el("span",{class:"spacer"}), el("span",{class:"pill "+(d.nivel||""),text:`${d.n} · ${moneyK(d.monto)}`})),
      el("p",{}, el("b",{text:"Qué pasó: "}), d.que), el("p",{}, el("b",{text:"Cómo evitarlo: "}), d.evitar)))),
    el("p",{class:"hint",text:"Tocá cada problema para ver qué lo causa. Compartilo con quien carga las ventas y el Templete: la mayoría se evita cargando bien en el momento."}));
}
function pintarCobPasos39(cont, recargar){
  const R = COBVAL39; cont.textContent = ""; R.recibosMarcados = R.recibosMarcados || {};
  const SI = (R.sinImputar && R.sinImputar.lista) || [], grupos = { imputar:[], registrar:[], revisar:[], reclamar:[], marcadas:[] };
  R.lista.forEach(x=>grupos[pasoDe39(x)].push(x));
  const recPend = SI.filter(r=>!R.recibosMarcados[r.numero]), recMarc = SI.filter(r=>R.recibosMarcados[r.numero]);
  const n = k => k==="imputar" ? recPend.length + grupos.imputar.length : k==="marcadas" ? grupos.marcadas.length + recMarc.length : grupos[k].length;
  const monto = k => (k==="imputar" ? recPend.reduce((a,r)=>a+r.libre,0) : 0) + grupos[k].reduce((a,x)=>a+x.saldo,0);
  const pend = ["imputar","registrar","revisar","reclamar"].reduce((a,k)=>a+n(k),0), cerr = (R.confirmadas||[]).filter(c=>String(c.confirmada||"").slice(0,7)===hoyAR39().slice(0,7)).length;
  const bA = el("button",{class:"btn sm",type:"button",text:"🔄 Leer de nuevo"}); bA.onclick = ()=>recargar(bA);
  const colP = { imputar:CZM39.bad, registrar:CZM39.warn, revisar:"#64748B", reclamar:"#7C3AED" };
  cont.append(el("div",{class:"card"},
    el("div",{class:"row"}, anillo39((cerr+pend)?cerr/(cerr+pend)*100:100, `${cerr}/${cerr+pend}`), el("div",{style:"flex:1;min-width:180px"},
      el("h2",{style:"margin:0",text: pend ? `Te quedan ${pend} cobranzas por cerrar` : "🎉 No quedan cobranzas por cerrar"}),
      el("p",{class:"hint",style:"margin:2px 0 0",text:`Este mes Contabilium confirmó ${cerr} que cerraste. Leído de Contabilium el ${fechaHora(R.leida)}.`})), bA),
    apilada39(["imputar","registrar","revisar","reclamar"].map(k=>({ nombre:PASOS_COB39.find(p=>p[0]===k)[1]+` (${n(k)})`, monto:monto(k), color:colP[k] }))),
    R.sinImputarError ? el("p",{class:"notice warn",text:"No se pudieron leer los recibos «a cuenta»: "+R.sinImputarError}) : null,
    R.sinImputar && R.sinImputar.fuente ? el("p",{class:"hint",text:`Recibos «a cuenta»: lista de Contabilium («Aplicar cobranzas a cuenta») leída el ${fechaHora(R.sinImputar.leida)}. Se actualiza con cada «actualizar todo».`}) : null,
    R.sinImputar && R.sinImputar.pendientesDeLeer ? el("p",{class:"hint",text:`Faltan revisar ${R.sinImputar.pendientesDeLeer} recibos viejos: se completan en las próximas lecturas.`}) : null));
  cont.append(diagnosticoCob39(R.diagnostico));
  // Pasos
  let actual = ["imputar","registrar","revisar","reclamar"].find(k=>n(k)) || "imputar", fLoc = "", fTxt = "";
  const segs = el("div",{class:"row seg38 pasoscob39"}), caja = el("div",{class:"stack"});
  const sel = el("select",{"aria-label":"Local"}, el("option",{value:"",text:"Todos los locales"}), el("option",{value:"Palermo",text:"Palermo (0001)"}), el("option",{value:"Janette",text:"Janette (0007)"}));
  const q = el("input",{type:"search",placeholder:"Buscar cliente o número…",autocomplete:"off"});
  const ver = x => (!fLoc || x.local===fLoc) && (!fTxt || (String(x.cliente)+" "+(x.cot||x.numero||"")).toLowerCase().includes(fTxt));
  const repintar = () => pintarCobPasos39(cont, recargar);
  const pinta = () => { caja.textContent = ""; [...segs.children].forEach(b=>b.setAttribute("aria-pressed", b.dataset.k===actual));
    const P = PASOS_COB39.find(p=>p[0]===actual), lst = el("div",{class:"cobl39"});
    caja.append(el("div",{class:"card"}, el("h3",{style:"margin-top:0",text:`${P[2]} · ${n(actual)}`}), el("p",{class:"hint",text:P[3]}), lst));
    if (actual==="imputar"){ recPend.filter(ver).forEach(r=>lst.append(filaRec39(r, false, repintar))); }
    if (actual==="marcadas"){ recMarc.filter(ver).forEach(r=>lst.append(filaRec39(r, true, repintar))); }
    if (actual==="reclamar"){ const G = grupos.reclamar.filter(ver), tr = [["0 a 30 días",0,30],["31 a 60",31,60],["61 a 90",61,90],["Más de 90",91,1e9]];
      const tot = tr.map(([nn,a,b])=>({ nombre:nn, monto:G.filter(x=>(x.dias||0)>=a && (x.dias||0)<=b).reduce((s,x)=>s+x.saldo,0) }));
      lst.before(el("div",{}, el("p",{class:"k",text:"Antigüedad de lo que falta cobrar"}), apilada39(tot.map((t,i)=>Object.assign(t,{color:["#94A3B8","#D97706","#DC2626","#7F1D1D"][i]})))));
      G.slice().sort((a,b)=>(b.dias||0)-(a.dias||0)).slice(0,300).forEach(x=>lst.append(filaCob39(x, repintar))); }
    else grupos[actual].filter(ver).slice(0,300).forEach(x=>lst.append(filaCob39(x, repintar)));
    if (!lst.children.length) lst.append(el("p",{class:"hint",text: n(actual) ? "Nada con esos filtros." : "✅ Nada en este paso."})); };
  PASOS_COB39.forEach(([k,t])=>{ const b = el("button",{class:"btn sm",type:"button","data-k":k}, t, el("span",{class:"cnt39",text:String(n(k))})); b.onclick=()=>{ actual=k; pinta(); }; segs.append(b); });
  sel.onchange = ()=>{ fLoc = sel.value; pinta(); }; q.oninput = ()=>{ fTxt = q.value.trim().toLowerCase(); pinta(); };
  cont.append(segs, el("div",{class:"row cobfil39"}, sel, q), caja); pinta();
  // Descargas (toda la lista, incluidos los recibos a imputar)
  const col = ["Paso","Local","Factura","Cliente","Fecha","Días","Total","Saldo","Cobro: fecha","Medio de pago","Cobro: importe","Fila Templete","Qué hacer"];
  const nomP = Object.fromEntries(PASOS_COB39.map(p=>[p[0], p[2].replace(/^\S+\s/,"")]));
  const hojas = ["imputar","registrar","revisar","reclamar","marcadas"].map(k=>({ nombre:nomP[k].slice(0,31), columnas:col, dinero:[6,7,10], totales:[7],
    filas: grupos[k].map(x=>[nomP[k], x.local, x.cot, x.cliente, fCob39(x.fecha), x.dias, x.total, x.saldo, x.cobro?fCob39(x.cobro.fecha):"", txtMedios39(x), x.cobro?x.cobro.monto:"", x.cobro?x.cobro.fila:"", x.motivo]) })).filter(h=>h.filas.length);
  if (SI.length) hojas.unshift({ nombre:"Recibos a imputar", columnas:["Recibo","Cliente","Fecha","Días","Importe","Sin imputar","Medios","Imputar a","Qué hacer","Marcado"], dinero:[4,5], totales:[5],
    filas: SI.map(r=>[r.numero, r.cliente, fCob39(r.fecha), r.dias, r.importe, r.libre, (r.medios||[]).map(m=>m.medio+" "+m.monto).join(" + "), r.aplicarA.join(", "), r.accion, R.recibosMarcados[r.numero]?"Sí":""]) });
  if ((R.diagnostico||[]).length) hojas.push({ nombre:"Qué está fallando", columnas:["Problema","Cantidad","Monto","Qué pasó","Cómo evitarlo"], dinero:[2], filas:R.diagnostico.map(d=>[d.titulo,d.n,d.monto,d.que,d.evitar]) });
  const D = { titulo:"Cobranzas por cerrar · Palermo y Janette", archivo:`Cobranzas_${hoyAR39()}`, actualizado:R.leida, generado:new Date().toISOString(), por:(S.user&&S.user.nombre)||"", hojas };
  const bx = el("button",{class:"btn sm",type:"button",text:"⬇️ Excel"}), bp = el("button",{class:"btn sm",type:"button",text:"⬇️ PDF"});
  bx.onclick = async ()=>{ spinBtn(bx,"Armando…"); try{ await exportarXLSX37(D); }catch(e){ toast(msgErr(e)); } unspin(bx); };
  bp.onclick = async ()=>{ spinBtn(bp,"Armando…"); try{ await exportarPDF37(D); }catch(e){ toast(msgErr(e)); } unspin(bp); };
  if (hojas.length) cont.append(el("div",{class:"row descargas37"}, el("span",{class:"hint",text:"Toda la lista:"}), bx, bp));
}
/** Bloque de cobranzas dentro de Mi cierre (los datos piden tu PIN). */
function bloqueCobranzas39(){
  const box = el("section",{class:"stack",id:"cob39"});
  const cab = el("div",{class:"card"}, el("h2",{style:"margin:0 0 4px",text:"💳 Cerrar cobranzas · Palermo y Janette"}),
    el("p",{class:"hint",text:"La app cruza cada factura con saldo en Contabilium con los cobros del Templete y los recibos «a cuenta», y te ordena qué hacer en 4 pasos. No carga nada en Contabilium: vos hacés el paso allá y lo marcás acá."}));
  const b = el("button",{class:"btn primary",type:"button",text:"🔒 Abrir mis cobranzas (con tu PIN)"});
  const cont = el("div",{class:"stack"});
  const cargar = async (forzar, btn) => { spinBtn(btn, forzar ? "Leyendo Contabilium y el Templete (1 a 3 min)…" : "Buscando…");
    try{ COBVAL39 = await apiS("cobranzasValidar", !!forzar); b.remove(); pintarCobPasos39(cont, recargar); }catch(e){ toast(msgErr(e)); unspin(btn); } };
  const recargar = btn => cargar(true, btn);
  b.onclick = () => cargar(false, b);
  if (!COBVAL39) cab.append(b);
  box.append(cab, cont); if (COBVAL39) pintarCobPasos39(cont, recargar);
  return box;
}

/* ---------- Llegadas tarde: lo que ve la persona al fichar ---------- */
function leerCert39(){
  return new Promise(res=>{
    const i = el("input",{type:"file",accept:"image/*,application/pdf",style:"position:fixed;left:-9999px"});
    const fin = v => { i.remove(); res(v); };
    i.addEventListener("change", async ()=>{ const f = i.files[0]; if (!f) return fin(null);
      if (f.size > 4*1024*1024 && f.type==="application/pdf"){ toast("El PDF pesa más de 4 MB. Sacale una foto al certificado."); return fin(null); }
      try{ if (/^image\//.test(f.type)) return fin(await aDataURL(f));
        const r = new FileReader(); r.onload = ()=>fin(r.result); r.onerror = ()=>{ toast("No se pudo leer el archivo."); fin(null); }; r.readAsDataURL(f); }
      catch(e){ toast("No se pudo leer el archivo."); fin(null); } });
    i.addEventListener("cancel", ()=>fin(null));
    document.body.append(i); i.click();
  });
}
const MOT39 = [["transporte","🚌 Transporte o tránsito"],["medico","🩺 Médico"],["estudio","📚 Examen o estudio"],["personal","🏠 Personal"],["otro","✏️ Otro"]];
/** Formulario «¿Por qué llegaste tarde?». llamar(fn, ...args) usa la sesión que corresponda; alListo(T) recibe la novedad actualizada. */
function formTardanza39(T, {llamar, alListo, vigilar}={}){
  let aviso = T.aviso, motivo = T.motivo || "", cert = null;
  const box = el("div",{class:"tard39"});
  const pinta = () => { box.textContent = "";
    if (T.respuesta==="respondida"){
      box.append(el("p",{}, el("b",{text:"📨 Ya se lo mandaste a RR. HH."}), ` ${T.aviso?"Avisaste":"No avisaste"} · ${(MOT39.find(m=>m[0]===T.motivo)||["",T.motivo])[1]}.`),
        T.faltaCertificado ? el("div",{class:"notice warn"}, el("b",{text:"Falta el certificado. "}), "Sacale una foto o subí el PDF para que RR. HH. pueda aprobarla.", el("div",{class:"row",style:"margin-top:8px"}, botonCert())) :
        el("p",{class:"hint",text:"RR. HH. la va a revisar. Te avisamos acá cuando la resuelvan."}));
      return; }
    const si = el("button",{class:"btn"+(aviso===true?" primary":""),type:"button","aria-pressed":aviso===true,text:"👍 Sí, avisé"}), no = el("button",{class:"btn"+(aviso===false?" primary":""),type:"button","aria-pressed":aviso===false,text:"🙊 No avisé"});
    si.onclick = ()=>{ aviso = true; vigilar&&vigilar(); pinta(); }; no.onclick = ()=>{ aviso = false; vigilar&&vigilar(); pinta(); };
    const chips = el("div",{class:"mot39"}, MOT39.map(([k,t])=>el("button",{class:"chip39"+(motivo===k?" on":""),type:"button","aria-pressed":motivo===k,text:t,onclick:()=>{ motivo = k; vigilar&&vigilar(); pinta(); }})));
    const det = el("textarea",{maxlength:"300",rows:"2",placeholder: motivo==="otro" ? "Contá qué pasó (obligatorio)" : "Si querés, sumá un detalle (opcional)","aria-label":"Detalle"}); det.value = box.dataset.det || ""; det.oninput = ()=>{ box.dataset.det = det.value; vigilar&&vigilar(); };
    const pideCert = motivo==="medico" || motivo==="estudio";
    const env = el("button",{class:"btn primary",type:"button",text: pideCert && !cert ? "Enviar (subo el certificado después)" : "Enviar a RR. HH."});
    env.onclick = async ()=>{ if (aviso==null) return toast("Contanos si avisaste."); if (!motivo) return toast("Elegí el motivo.");
      spinBtn(env,"Enviando…"); try{ const r = await llamar("justificarTardanza", T.id, { aviso, motivo, detalle:det.value, certificado:cert }); Object.assign(T, r);
        toast(r.faltaCertificado ? "📨 Enviado. Acordate de subir el certificado." : "📨 Enviado a RR. HH."); alListo&&alListo(T); pinta(); }
      catch(e){ unspin(env); toast(msgErr(e)); } };
    box.append(el("p",{class:"k",text:"1 · ¿Avisaste que ibas a llegar tarde?"}), el("div",{class:"row"}, si, no),
      el("p",{class:"k",text:"2 · ¿Por qué?"}), chips, det,
      pideCert ? el("div",{class:"notice"+(cert?" ok":" warn")}, el("b",{text: cert ? "📎 Certificado listo para enviar." : "📎 Para médico o examen, RR. HH. necesita el certificado."}),
        el("div",{class:"row",style:"margin-top:6px"}, el("button",{class:"btn sm",type:"button",text: cert ? "Cambiar archivo" : "📷 Sacar foto o subir PDF",onclick:async()=>{ const f = await leerCert39(); if (f){ cert = f; pinta(); } }}))) : "",
      el("div",{class:"row",style:"margin-top:8px"}, env));
  };
  const botonCert = () => { const b = el("button",{class:"btn primary sm",type:"button",text:"📷 Subir certificado"});
    b.onclick = async ()=>{ const f = await leerCert39(); if (!f) return; spinBtn(b,"Subiendo…");
      try{ const r = await llamar("subirCertificado", T.id, f); Object.assign(T, r); toast("📎 Certificado enviado a RR. HH."); alListo&&alListo(T); pinta(); }catch(e){ unspin(b); toast(msgErr(e)); } };
    return b; };
  pinta(); return box;
}
/** Tarjeta para la pantalla de fichada: llegadas tarde que esperan respuesta y las ya resueltas por RR. HH. */
function bloqueTardanzas39(L, opts){
  if (!(L||[]).length) return null;
  const box = el("div",{class:"stack tards39"});
  L.forEach(T=>{
    if (T.estado!=="abierta"){ const ok = T.estado==="justificada";
      const b = el("button",{class:"btn sm",type:"button",text:"Entendido"});
      b.onclick = async ()=>{ try{ await opts.llamar("tardanzaVista", T.id); }catch(e){} b.closest(".tard39-r").remove(); };
      box.append(el("div",{class:"notice tard39-r "+(ok?"ok":"bad")}, el("b",{text: ok ? `✅ RR. HH. justificó tu llegada tarde del ${fmtF(T.fecha)}.` : `❌ RR. HH. no justificó tu llegada tarde del ${fmtF(T.fecha)}.`}),
        T.nota ? ` «${T.nota}»` : "", " ", b)); return; }
    box.append(el("div",{class:"card tard39-c"}, el("h3",{style:"margin:0",text:`⏰ Llegaste ${T.minutos} min tarde el ${fmtF(T.fecha)}`}),
      el("p",{class:"hint",text:`Entraste ${T.hora} y tu horario es ${T.horario}. Contanos qué pasó: va directo a RR. HH. para que lo apruebe.`}), formTardanza39(T, opts)));
  });
  return box;
}

/* ---------- RR. HH.: llegadas tarde para aprobar ---------- */
function cardTardanzasRRHH39(L, recargar){
  const T = L.filter(n=>n.origen==="fichada" && n.tipo==="llegada_tarde"), pend = T.filter(n=>n.estado==="abierta");
  if (!T.length) return null;
  const fila = n => { const lista = n.respuesta==="respondida", mot = (MOT39.find(m=>m[0]===n.motivo)||["",n.motivo||""])[1];
    const ap = el("button",{class:"btn sm primary",type:"button",text:"✅ Justificar"}), re = el("button",{class:"btn sm",type:"button",text:"❌ No justificar"});
    const nota = el("input",{type:"text",maxlength:"300",placeholder:"Nota para la persona (opcional)","aria-label":"Nota"});
    const decidir = async (estado, b) => { if (estado==="no_justificada" && !nota.value.trim() && !(await confirmar("¿No justificar sin dejar una nota?","Sí, sin nota"))) return;
      spinBtn(b,"Guardando…"); try{ await apiS("actualizarNovedad", n.id, estado, nota.value); toast("Listo: la persona lo ve la próxima vez que ficha."); recargar(); }catch(e){ unspin(b); toast(msgErr(e)); } };
    ap.onclick = ()=>decidir("justificada", ap); re.onclick = ()=>decidir("no_justificada", re);
    const vc = n.certificado ? el("button",{class:"btn sm",type:"button",text:"📎 Ver certificado",onclick:async e=>{ const b = e.currentTarget; spinBtn(b,"Abriendo…");
      try{ const c = await apiS("verCertificado", n.id); unspin(b); const src = `data:${c.tipo};base64,${c.b64}`;
        if (/^image\//.test(c.tipo)) verFoto(src, "Certificado · "+c.nombre);
        else { const bl = await (await fetch(src)).blob(), u = URL.createObjectURL(bl); window.open(u, "_blank"); setTimeout(()=>URL.revokeObjectURL(u), 60000); } }
      catch(x){ unspin(b); toast(msgErr(x)); } }}) : null;
    return el("li",{class:"tardr39"+(n.estado!=="abierta"?" hecha":"")},
      el("div",{class:"row"}, el("b",{text:n.nombre}), el("span",{class:"hint",text:` · ${fmtF(n.fecha)} · entró ${n.hora||"–"} (horario ${n.horario||"–"})`}), el("span",{class:"spacer"}),
        el("span",{class:"pill "+((n.minutos||0)>=30?"bad":"warn"),text:`${n.minutos||"?"} min tarde`})),
      lista ? el("div",{class:"row"}, el("span",{class:"pill "+(n.aviso?"ok":"bad"),text:n.aviso?"👍 Avisó":"🙊 No avisó"}), el("span",{class:"pill",text:mot}),
          n.certificado ? el("span",{class:"pill ok",text:"📎 Con certificado"}) : n.faltaCertificado ? el("span",{class:"pill warn",text:"📎 Falta el certificado"}) : null) :
        el("p",{class:"hint",text:"⏳ Todavía no explicó el motivo (se le pide al fichar)."}),
      n.motivoTxt ? el("p",{class:"hint",text:`«${n.motivoTxt}»`}) : null,
      n.estado==="abierta" ? el("div",{class:"row"}, vc, nota, ap, re) : el("p",{class:"hint"}, n.estado==="justificada"?"✅ Justificada":"❌ No justificada", n.actualizadoPor?` por ${n.actualizadoPor}`:"", n.nota?` · «${n.nota}»`:"", vc?" · ":"", vc));
  };
  return el("div",{class:"card"}, el("h2",{text:`⏰ Llegadas tarde para aprobar · ${pend.length}`}),
    el("p",{class:"lead",text:"Las detecta la app cuando alguien ficha la entrada después de su horario (más la tolerancia). La persona contesta si avisó y por qué; si fue por médico o examen, adjunta el certificado."}),
    el("ul",{class:"tardrl39"}, pend.map(fila)),
    T.length>pend.length ? el("details",{class:"mas39"}, el("summary",{text:`Ya resueltas (${T.length-pend.length})`}), el("ul",{class:"tardrl39"}, T.filter(n=>n.estado!=="abierta").slice(0,40).map(fila))) : null);
}
/* ===================== 3.3 · Resumen hablado (Web Speech API del navegador: sin servicios pagos ni claves) =====================
   El texto lo arma el servidor con datos reales; acá solo se lee en voz alta. Nunca suena solo: únicamente al tocar un botón. */
const VOZ_KEY = "hb3_voz";
const VOZ = {
  soporta(){ return typeof speechSynthesis !== "undefined" && typeof SpeechSynthesisUtterance !== "undefined"; },
  velocidad(){ const v = lsGet(VOZ_KEY); return ["lenta","normal","rapida"].includes(v) ? v : "normal"; },
  setVelocidad(v){ lsSet(VOZ_KEY, v); },
  rate(){ return {lenta:0.8, normal:1, rapida:1.25}[this.velocidad()]; },
  /* 3.8 · Cambiar la velocidad mientras suena: el audio neural cambia al instante; la voz del teléfono retoma el bloque actual. */
  cambiarVelocidad(v){ this.setVelocidad(v);
    if (this._audio){ try{ this._audio.playbackRate = this.rate(); }catch(e){} return; }
    const ses = this.activa; if (ses && ses.retomar && !this._pausa) ses.retomar(); },
  voces(){ try{ return speechSynthesis.getVoices()||[]; }catch(e){ return []; } },
  /* 3.5 · Voz femenina o masculina (se recuerda por usuario en este teléfono). Por defecto, femenina. */
  claveGenero(){ return "hb35_voz_genero_"+((S.user&&(S.user.usuario||S.user.legajo||S.user.id))||"anon"); },
  genero(){ return "femenina"; },   // 3.7: solo voz femenina (se quitó la masculina)
  setGenero(g){ lsSet(this.claveGenero(), g==="masculina"?"masculina":"femenina"); },
  /* Género de una voz por su nombre o identificador. En Android (Samsung, Google) Chrome suele exponer voces sin nombre de persona:
     se reconocen los códigos del motor de Google (es-us-x-esd = masculina, es-us-x-esf/sfb = femenina, etc.). */
  generoDe(v){ const n = String(v && (v.name + " " + (v.voiceURI||"")) || "").toLowerCase();
    if (/female|mujer|femenin|helena|laura|sabina|paulina|m[oó]nica|elena|luc[ií]a|isabel|camila|valeria|elvira|dalia|paloma|conchita|pen[eé]lope|lupe|esperanza|marisol|salom[eé]|carla|ximena|soledad|beatriz|francisca|catalina|x-esf|x-sfb|x-eea|x-eec|x-eee|smtf|google espa[nñ]ol( de estados unidos)?$/i.test(n)) return "femenina";
    if (/\bmale\b|hombre|masculin|tom[aá]s|ra[uú]l|pablo|jorge|[aá]lvaro|diego|carlos|juan|enrique|gerardo|federico|mateo|alonso|emilio|jos[eé]|andr[eé]s|gonzalo|lorenzo|x-esd|x-esc|x-eed|x-eef|x-esm|smtm/i.test(n)) return "masculina";
    return null; },
  mejorVoz(){
    const vs = this.voces(); if (!vs.length) return null;
    const g = this.genero(), norm = l => String(l||"").replace("_","-").toLowerCase();
    const buena = L => L.find(v=>/natural|neural|premium|enhanced|google/i.test(v.name)) || L[0];
    const es = vs.filter(v=>/^es/i.test(v.lang));
    // 1º: una voz del género elegido (en el orden de idiomas); 2º: cualquier voz en español (el tono se ajusta en pitch()).
    for (const l of ["es-ar","es-419","es-us","es-mx","es-es"]){ const c = es.filter(v=>norm(v.lang)===l && this.generoDe(v)===g); if (c.length) return buena(c); }
    const cg = es.filter(v=>this.generoDe(v)===g); if (cg.length) return buena(cg);
    for (const l of ["es-ar","es-419","es-us","es-mx","es-es"]){ const c = es.filter(v=>norm(v.lang)===l); if (c.length) return buena(c); }
    return es.length ? buena(es) : null;
  },
  /* 3.7 · En Android, Chrome reproduce siempre la voz predeterminada del sistema para el idioma, aunque se elija otra: el género del
     nombre de la voz no es confiable. Ahí la voz masculina se logra siempre con el tono (más grave y apenas más lenta). */
  android: /Android/i.test(navigator.userAgent||""),
  generoReal(voz){ return this.android ? null : this.generoDe(voz); },
  pitch(voz){ const g = this.genero(), gv = this.generoReal(voz); if (gv===g) return 1; if (g==="masculina") return this.android ? 0.42 : 0.55; return gv==="masculina" ? 1.35 : 1.04; },
  ajusteRate(voz){ const g = this.genero(), gv = this.generoReal(voz); return g==="masculina" && gv!=="masculina" ? 0.94 : 1; },
  /* Fluidez: bloques largos (varias oraciones juntas, hasta ~260 caracteres) en lugar de una oración por vez: menos cortes entre frases. */
  bloques(texto){
    const ora = String(texto).replace(/\s+/g," ").match(/[^.!?;]+[.!?;]+["»]?\s*|[^.!?;]+$/g) || [String(texto)], out = [];
    let b = ""; ora.forEach(o=>{ if ((b+o).length > 260 && b){ out.push(b.trim()); b = o; } else b += o; }); if (b.trim()) out.push(b.trim());
    return out;
  },
  activa:null, onEstado:null, neuralOk:null, _audio:null,
  /* 3.7 · Voz neural del servidor (Google Cloud Text-to-Speech, si la administración cargó la clave en el servidor): suena natural, con
     voz de hombre o de mujer reales. Si no está configurada o falla, se usa la voz del teléfono sin cortar la lectura. */
  async neural(texto, ses){
    if (this.neuralOk === false || typeof apiS !== "function" || !S.token) return false;
    let r; try{ r = await apiS("vozNeural", texto, this.genero(), "normal"); }catch(e){ return false; }   // la velocidad se aplica al reproducir (se puede cambiar en vivo)
    if (!r || !r.disponible){ this.neuralOk = false; return false; }
    this.neuralOk = true;
    if (this.activa !== ses) return true;
    const bin = Uint8Array.from(atob(r.audio), c=>c.charCodeAt(0)), url = URL.createObjectURL(new Blob([bin],{type:"audio/mpeg"}));
    const a = ses.audio; a.src = url; this._audio = a;
    const fin = () => { URL.revokeObjectURL(url); if (this.activa !== ses) return; this.activa = null; this._audio = null; if (this.onEstado) this.onEstado(false); if (ses.onFin) ses.onFin(); };
    a.onended = fin; a.onerror = fin;
    try{ a.playbackRate = this.rate(); a.preservesPitch = true; await a.play(); a.playbackRate = this.rate(); }catch(e){ URL.revokeObjectURL(url); this._audio = null; return false; }
    return true;
  },
  hablar(texto, onFin){
    if (!this.soporta() && this.neuralOk !== true) return false;
    this.detener();
    const ses = { onFin, i:0, audio: (typeof Audio!=="undefined" ? new Audio() : null) }; this.activa = ses;   // el <audio> se crea en el toque (permiso de reproducción)
    if (this.onEstado) this.onEstado(true);
    const local = () => {
      if (this.activa !== ses) return;
      if (!this.soporta()){ this.activa=null; if (this.onEstado) this.onEstado(false); return; }
      const voz = this.mejorVoz(), pitch = this.pitch(voz), partes = this.bloques(texto);
      const siguiente = () => {
        if (this.activa !== ses) return;
        if (ses.i >= partes.length){ this.activa=null; if (this.onEstado) this.onEstado(false); if (onFin) onFin(); return; }
        const u = new SpeechSynthesisUtterance(partes[ses.i++]);
        u.lang = voz ? voz.lang : "es-AR"; if (voz) u.voice = voz; u.rate = this.rate()*this.ajusteRate(voz); u.pitch = pitch;
        u.onend = siguiente; u.onerror = e => { if (e && (e.error==="interrupted"||e.error==="canceled")) return; siguiente(); };
        try{ speechSynthesis.speak(u); }catch(e){ siguiente(); }
      };
      ses.retomar = () => { ses.i = Math.max(0, ses.i-1); try{ speechSynthesis.cancel(); }catch(e){} setTimeout(siguiente, 60); };
      siguiente();
    };
    if (ses.audio && this.neuralOk !== false && S.token) this.neural(texto, ses).then(ok=>{ if (!ok) local(); }); else local();
    return true;
  },
  detener(){ this.activa=null; this._pausa=false; try{ speechSynthesis.cancel(); }catch(e){} if (this._audio){ try{ this._audio.pause(); }catch(e){} this._audio=null; } if (this.onEstado) this.onEstado(false); },
  pausar(){ try{ if (this._audio) this._audio.pause(); else speechSynthesis.pause(); this._pausa=true; }catch(e){} },
  reanudar(){ try{ if (this._audio) this._audio.play(); else speechSynthesis.resume(); this._pausa=false; }catch(e){} },
  pausado(){ return !!this._pausa; }
};
try{ if (VOZ.soporta()){ speechSynthesis.getVoices(); speechSynthesis.addEventListener("voiceschanged", ()=>{}); } }catch(e){}
addEventListener("pagehide", ()=>VOZ.detener());

/* 3.8 · Velocidad de lectura en todas las barras de audio: Lento · Medio · Rápido (se recuerda en el teléfono y cambia en vivo). */
const VEL_TXT = [["lenta","🐢 Lento"],["normal","Medio"],["rapida","🐇 Rápido"]];
function selVelocidad(){
  const g = el("div",{class:"row vel38",role:"group","aria-label":"Velocidad de lectura"}, el("span",{class:"hint",text:"Velocidad:"}));
  const pintar = () => [...g.querySelectorAll("button")].forEach(b=>b.setAttribute("aria-pressed", String(b.dataset.v===VOZ.velocidad())));
  VEL_TXT.forEach(([v,t])=>g.append(el("button",{class:"btn sm",type:"button",text:t,"data-v":v,onclick:()=>{ VOZ.cambiarVelocidad(v); document.querySelectorAll(".vel38").forEach(x=>x.dispatchEvent(new Event("vel"))); }})));
  g.addEventListener("vel", pintar); pintar();
  return g;
}
/* Barra de audio arriba del tablero: botones (solo los que tienen algo para leer), Detener, voz femenina/masculina y velocidad (se recuerdan).
   Muestra en pantalla el mismo texto que se lee. */
function barraAudio(A){
  const box = el("section",{class:"card audio","aria-label":"Resumen hablado"});
  if (!A) return box;
  const titulo = el("b",{text:""}), txt = el("p",{class:"audio-txt",hidden:true}), estado = el("span",{class:"hint estado",text:""});
  const leer = (k, t) => { titulo.textContent = t.charAt(0).toUpperCase()+t.slice(1); txt.textContent = A[k]; txt.hidden=false;
    if (!VOZ.soporta()){ estado.textContent="Este navegador no tiene voz: el texto queda visible para leerlo."; return; }
    VOZ.hablar(A[k]); };
  VOZ.onEstado = on => { box.classList.toggle("hablando", on); estado.textContent = on ? "🔊 Leyendo… tocá Detener para cortar." : ""; };
  const B = [["general","🔊 Escuchar resumen"],["comercial","🔊 Escuchar KPIs comerciales"],["auditoria","🔊 Escuchar KPIs de auditoría"],["acciones","🔊 Escuchar acciones comerciales"],["rrhh","🔊 Escuchar RRHH"]]
    .filter(([k])=>A[k] && String(A[k]).trim()).map(([k,t])=>el("button",{class:"btn"+(k==="general"?" primary":""),type:"button",text:t,"data-audio":k,onclick:()=>leer(k, t.replace("🔊 Escuchar ",""))}));
  box.append(...[el("h3",{},icono("audio",20)," Resumen hablado"),
    el("div",{class:"row"}, ...B, el("button",{class:"btn danger",type:"button",text:"⏹️ Detener",onclick:()=>VOZ.detener()})), selVelocidad(),
    !VOZ.soporta() ? el("div",{class:"notice warn",text:"Tu navegador no tiene síntesis de voz. Al tocar un botón, el texto se muestra igual."}) : null,
    estado, el("div",{class:"audio-panel"}, titulo, txt)].filter(Boolean));
  return box;
}
/* ===================== 3.3 · Vacaciones (todo dentro de la app, sin mails) =====================
   Personal: mismo usuario + PIN de la fichada. Jefes: módulo "Vacaciones" (permiso propio). El servidor valida dueño y permiso siempre. */
const EST_VAC = {pendiente:["Pendiente","warn"], aprobada:["Aprobada","ok"], rechazada:["Rechazada","bad"], cancelada:["Cancelada",""]};
const pillVac = e => { const [t,c] = EST_VAC[e]||[e,""]; return el("span",{class:"pill "+c,text:t}); };
const MESC = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
const sumarD = (f,n) => { const d=new Date(f+"T12:00:00Z"); d.setUTCDate(d.getUTCDate()+n); return d.toISOString().slice(0,10); };
const diasEntre = (a,b) => Math.round((new Date(b+"T12:00:00Z")-new Date(a+"T12:00:00Z"))/86400000)+1;
const dowD = f => new Date(f+"T12:00:00Z").getUTCDay();
const rangoVac = (a,b) => a===b ? fmtF(a) : `${fmtF(a)} al ${fmtF(b)}`;

/* Calendario mensual accesible (botones). opts: {mes:'YYYY-MM', feriados:[{fecha,nombre}], periodos:[{desde,hasta,nombre,estado,mio}], sel:{desde,hasta}, min, onSel(fecha), diasOperativos, soloLectura} */
function calendarioMes(o){
  const [y,m] = o.mes.split("-").map(Number), primero = o.mes+"-01", nDias = new Date(Date.UTC(y,m,0)).getUTCDate();
  const fer = {}; (o.feriados||[]).forEach(f=>{ fer[f.fecha]=f.nombre; });
  const grid = el("div",{class:"cal",role:"group","aria-label":"Calendario de "+MESC[m-1]+" "+y});
  ["L","M","M","J","V","S","D"].forEach(d=>grid.append(el("span",{class:"cal-h","aria-hidden":"true",text:d})));
  const off = (dowD(primero)+6)%7; for (let i=0;i<off;i++) grid.append(el("span",{class:"cal-v"}));
  for (let d=1; d<=nDias; d++){
    const f = o.mes+"-"+String(d).padStart(2,"0"), dw = dowD(f);
    const per = (o.periodos||[]).filter(p=>p.desde<=f && p.hasta>=f);
    const enSel = o.sel && o.sel.desde && f>=o.sel.desde && f<=(o.sel.hasta||o.sel.desde);
    const cls = ["cal-d"]; if (fer[f]) cls.push("fer"); if (o.diasOperativos && !o.diasOperativos.includes(dw)) cls.push("noabre"); if (f===hoy()) cls.push("hoy");
    if (enSel) cls.push("sel"); if (per.some(p=>p.mio)) cls.push("mio"); per.forEach(p=>{ if (p.estado) cls.push("p-"+p.estado); });
    const deshab = o.soloLectura || (o.min && f<o.min);
    const tit = [fer[f]?"Feriado: "+fer[f]:"", ...per.map(p=>(p.nombre?p.nombre+": ":"")+(EST_VAC[p.estado]?EST_VAC[p.estado][0]:p.estado||""))].filter(Boolean).join(" · ");
    const b = el(deshab?"span":"button",{class:cls.join(" "),type:deshab?null:"button",title:tit||null,"aria-label":`${d} de ${MESC[m-1]}${tit?" · "+tit:""}`,"data-f":f,onclick:deshab?null:()=>o.onSel&&o.onSel(f)}, el("span",{class:"n",text:d}),
      per.length ? el("span",{class:"dots"}, per.slice(0,3).map(p=>el("i",{class:"dot "+(p.estado||"")}))) : null);
    grid.append(b);
  }
  return el("div",{class:"calmes"}, el("div",{class:"cal-t",text:cap(MESC[m-1])+" "+y}), grid);
}
/* Varios meses con navegación. */
function calendarioVac(o){
  let ini = o.mes || hoy().slice(0,7);
  const wrap = el("div",{class:"calwrap"});
  const pintar = ()=>{ wrap.textContent="";
    const [y,m] = ini.split("-").map(Number);
    const nav = el("div",{class:"row calnav"}, el("button",{class:"btn sm",type:"button","aria-label":"Mes anterior",text:"‹",onclick:()=>{ ini = new Date(Date.UTC(y,m-2,1)).toISOString().slice(0,7); pintar(); }}),
      el("span",{class:"spacer"}), el("button",{class:"btn sm",type:"button","aria-label":"Mes siguiente",text:"›",onclick:()=>{ ini = new Date(Date.UTC(y,m,1)).toISOString().slice(0,7); pintar(); }}));
    wrap.append(nav);
    const meses = el("div",{class:"calmeses"});
    for (let i=0;i<(o.meses||2);i++){ const d=new Date(Date.UTC(y,m-1+i,1)); meses.append(calendarioMes(Object.assign({}, o, {mes:d.toISOString().slice(0,7)}))); }
    wrap.append(meses, el("div",{class:"row leyenda"}, el("span",{class:"pill"},el("i",{class:"dot aprobada"})," aprobadas"), el("span",{class:"pill"},el("i",{class:"dot pendiente"})," pendientes"), el("span",{class:"pill fer-l",text:"feriado"}), o.diasOperativos?el("span",{class:"pill noabre-l",text:"no abre"}):null)); };
  pintar(); wrap.repintar = pintar;
  return wrap;
}

/* ----- Personal: mis vacaciones (misma identificación que la fichada) ----- */
function loginEmpleado(body, texto, onOk){
  const u = el("input",{type:"text",autocomplete:"username",autocapitalize:"none",spellcheck:"false",placeholder:"Tu usuario",maxlength:"20","aria-label":"Usuario"});
  const p = el("input",{type:"password",inputmode:"numeric",autocomplete:"current-password",maxlength:"6",placeholder:"Tu PIN","aria-label":"PIN"});
  const err = el("div",{class:"notice bad",hidden:true}), b = el("button",{class:"btn primary big-btn",type:"submit",text:"Continuar"});
  body.append(el("form",{class:"card lockcard",onsubmit:async e=>{ e.preventDefault(); err.hidden=true; spinBtn(b,"Verificando…");
      try{ const r = await api("login", u.value.trim(), p.value); p.value=""; F.token=r.token; F.compartido=false; F.nombre=r.user.nombre; onOk(r); }
      catch(x){ unspin(b); err.textContent=msgErr(x); err.hidden=false; p.value=""; } }},
    el("div",{class:"lockicon",text:"🏖️"}), el("h2",{text:"Identificate"}), el("p",{class:"lead",text:texto}), el("div",{class:"grid"}, u, p, err, b)));
  setTimeout(()=>u.focus(),60);
}
/** 3.9zy · En febrero no se toman vacaciones (temporada de SALE). */
function tocaFebrero39(d, h){ if (!d) return false; for (let f=d; f<=(h||d); f=sumarD(f,1)) if (f.slice(5,7)==="02") return true; return false; }
function vVacacionesEmp(body){
  if (F.token) return vacEmp(body);
  loginEmpleado(body, "Usá el mismo usuario y PIN con el que fichás. Solo vos ves tus solicitudes.", ()=>{ body.textContent=""; vacEmp(body); });
}
async function vacEmp(body){
  clearTimeout(F.t); F.t = setTimeout(()=>{ finFichada(); body.textContent=""; vVacacionesEmp(body); toast("Sesión cerrada por inactividad"); }, 5*60*1000);
  body.textContent=""; body.append(el("div",{class:"card empty"}, el("span",{class:"spin"})," Cargando…"));
  let M; try{ M = await api("misVacaciones", F.token); }catch(e){ body.textContent=""; if (esAuth(e)){ finFichada(); return vVacacionesEmp(body); } return body.append(el("div",{class:"card notice bad",text:msgErr(e)})); }
  body.textContent="";
  // Novedades: solicitudes resueltas que todavía no vi
  if (M.novedades.length){
    const bl = el("button",{class:"btn sm",type:"button",text:"Marcar como leído",onclick:async e=>{ spinBtn(e.currentTarget); try{ await api("vacacionesVistas", F.token, M.novedades.map(v=>v.id)); vacEmp(body); }catch(x){ unspin(e.currentTarget); toast(msgErr(x)); } }});
    body.append(el("div",{class:"card novedades"}, el("h2",{text:"📬 Novedades"}), el("ul",{class:"action"}, M.novedades.map(v=>el("li",{}, el("span",{text:v.estado==="aprobada"?"✅":"❌"}), el("span",{}, `Tu solicitud del ${rangoVac(v.desde,v.hasta)} fue `, pillVac(v.estado), v.motivo?` · Motivo: ${v.motivo}`:"")))), bl));
  }
  // Pedir vacaciones
  const sel = {desde:null, hasta:null};
  const res = el("p",{class:"lead sel-txt",text:"Tocá el primer día y después el último."});
  const com = el("input",{type:"text",maxlength:"300",placeholder:"Comentario para tu jefe (opcional)"});
  const bS = el("button",{class:"btn primary big-btn",type:"submit",text:"Solicitar vacaciones",disabled:true});
  const periodos = M.equipo.map(e=>({desde:e.desde,hasta:e.hasta,nombre:e.nombre,estado:e.pendiente?"pendiente":"aprobada"})).concat(M.mias.filter(v=>v.estado==="pendiente"||v.estado==="aprobada").map(v=>({desde:v.desde,hasta:v.hasta,nombre:"Vos",estado:v.estado,mio:true})));
  const cuenta = ()=>{ if (!sel.desde) return; const h = sel.hasta||sel.desde; const n = diasEntre(sel.desde,h);
    let habiles = 0; for (let f=sel.desde; f<=h; f=sumarD(f,1)) if (M.diasOperativos.includes(dowD(f)) && !M.feriados.some(x=>x.fecha===f)) habiles++;
    res.textContent = `Del ${rangoVac(sel.desde,h)} · ${n} día${n===1?"":"s"} corrido${n===1?"":"s"}` + (M.modoDias==="apertura" ? ` (${habiles} día${habiles===1?"":"s"} de apertura: así se cuentan)` : ` · ${habiles} de apertura`) + (n>M.maxDias?` · supera el máximo de ${M.maxDias}`:"");
    const pisa = M.sinSolape && sel.desde ? M.equipo.filter(e=>e.mismaSucursal && e.desde<=h && e.hasta>=sel.desde) : [];   // 3.9zz · en Lima no se pisan
    if (pisa.length) res.textContent += ` · ⚠️ En ${M.sucursal} se superpone con ${pisa.map(e=>`${e.nombre.split(" ")[0]} (${rangoVac(e.desde,e.hasta)}${e.pendiente?", pendiente":""})`).join(", ")}: elegí otras fechas si podés.`;
    const feb = tocaFebrero39(sel.desde, h); if (feb) res.textContent += " · ⛔ Incluye días de febrero: en febrero no se pueden tomar vacaciones (estamos de SALE).";
    bS.disabled = !sel.hasta || n>M.maxDias || feb; };
  const cal = calendarioVac({mes:hoy().slice(0,7), meses:2, feriados:M.feriados, periodos, sel, min:hoy(), diasOperativos:M.diasOperativos,
    onSel:f=>{ if (!sel.desde || sel.hasta){ sel.desde=f; sel.hasta=null; } else if (f<sel.desde){ sel.desde=f; } else { sel.hasta=f; } cuenta(); cal.repintar(); }});
  body.append(el("form",{class:"card",onsubmit:async e=>{ e.preventDefault(); spinBtn(bS,"Enviando…");
      try{ const rv = await api("solicitarVacaciones", F.token, sel.desde, sel.hasta||sel.desde, com.value); if (rv && rv.aviso) alert("✅ Solicitud enviada.\n\n⚠️ "+rv.aviso); else toast("✅ Solicitud enviada. La revisa un jefe."); vacEmp(body); }
      catch(x){ unspin(bS); toast(msgErr(x)); if (esAuth(x)){ finFichada(); body.textContent=""; vVacacionesEmp(body); } } }},
    el("div",{class:"notice warn"}, el("b",{text:"⚠️ Febrero: no se pueden tomar vacaciones."}), " Ese mes estamos de SALE y necesitamos a todo el equipo."),
    M.sinSolape ? el("div",{class:"notice warn"}, el("b",{text:`⚠️ En ${M.sucursal} no se pueden pisar las vacaciones.`}), " Fijate en el calendario que nadie de tu equipo esté de vacaciones en esas fechas.") : null,
    el("h2",{text:`Pedir vacaciones · ${M.nombre.split(" ")[0]}`}), el("p",{class:"lead",text:"Elegí el primer y el último día en el calendario. Las fechas pasadas no se pueden pedir. Los puntos muestran vacaciones del equipo ya aprobadas (solo nombre y fechas)."}),
    cal, res, el("label",{class:"f"},"Comentario",com), bS));
  // Mis solicitudes
  const lista = el("div",{class:"vlist"});
  M.mias.forEach(v=>{
    const puedeCancelar = v.estado==="pendiente" || (v.estado==="aprobada" && v.desde>M.hoy);
    lista.append(el("div",{class:"vitem "+v.estado}, el("div",{class:"vinfo"}, el("b",{text:rangoVac(v.desde,v.hasta)}), el("span",{text:`${v.dias} día${v.dias===1?"":"s"} ${v.modoDias==="apertura"?"de apertura":"corridos"} · pedida el ${new Date(v.solicitado).toLocaleDateString("es-AR")}`}),
        v.comentario ? el("span",{class:"hint",text:"Tu comentario: "+v.comentario}) : null,
        v.estado==="rechazada" && v.motivo ? el("span",{class:"motivo",text:"Motivo del rechazo: "+v.motivo}) : null,
        v.decididoPor && v.estado!=="cancelada" ? el("span",{class:"hint",text:`Resuelta por ${v.decididoPor} el ${new Date(v.decidido).toLocaleDateString("es-AR")}`}) : null),
      el("div",{class:"row"}, pillVac(v.estado), puedeCancelar ? el("button",{class:"btn sm",type:"button",text:"Cancelar",onclick:async e=>{ if (!(await confirmar(`¿Cancelar la solicitud del ${rangoVac(v.desde,v.hasta)}?`,"Sí, cancelar",true))) return; try{ await api("cancelarVacaciones", F.token, v.id); toast("Solicitud cancelada"); vacEmp(body); }catch(x){ toast(msgErr(x)); } }}) : null)));
  });
  if (!M.mias.length) lista.append(el("div",{class:"empty",text:"Todavía no pediste vacaciones."}));
  body.append(el("div",{class:"card"}, el("h2",{text:"Mis vacaciones"}), lista));
  if (M.equipo.length) body.append(el("div",{class:"card"}, el("h3",{text:M.equipo.some(e=>e.pendiente)?"Equipo de vacaciones (aprobadas y pendientes de tu sucursal)":"Equipo de vacaciones (aprobadas)"}), el("ul",{class:"action"}, M.equipo.map(e=>el("li",{}, el("span",{text:"🏖️"}), el("span",{text:`${e.nombre}: ${rangoVac(e.desde,e.hasta)}${e.pendiente?" (pendiente)":""}`}))))));
  body.append(el("div",{class:"row"}, el("span",{class:"spacer"}), el("button",{class:"btn",type:"button",text:"Terminar",onclick:()=>{ finFichada(); body.textContent=""; vVacacionesEmp(body); }})));
}

/* ----- Jefes: solicitudes de vacaciones ----- */
async function vVacaciones(main){
  const body = el("div",{class:"stack"}); main.append(body);
  body.append(el("div",{class:"card empty"}, el("span",{class:"spin"})," Cargando solicitudes…"));
  let D; try{ D = await apiS("listarVacaciones"); }catch(e){ body.textContent=""; return body.append(el("div",{class:"card notice bad",text:msgErr(e)})); }
  body.textContent="";
  const recargar = ()=>{ main.textContent=""; route(); };
  const pend = D.lista.filter(v=>v.estado==="pendiente"), resto = D.lista.filter(v=>v.estado!=="pendiente");
  // Pendientes
  const lp = el("div",{class:"vlist"});
  pend.forEach(v=>{
    const cob = v.cobertura||{otras:[],feriados:[]};
    const avisos = [];
    if ((cob.pisanLima||[]).length) avisos.unshift(`⛔ LIMA: se pisa con ${cob.pisanLima.map(o=>`${o.nombre} (${rangoVac(o.desde,o.hasta)}${o.estado==="pendiente"?", pendiente":""})`).join(", ")}. En Lima no se deberían superponer: revisá antes de aprobar.`);
    if (cob.otras.length) avisos.push(`👥 En esas fechas ya tienen vacaciones aprobadas: ${cob.otras.map(o=>`${o.nombre} (${rangoVac(o.desde,o.hasta)})`).join(", ")}.`);
    if (cob.feriados.length) avisos.push(`🎉 Feriados en el período: ${cob.feriados.map(f=>`${fmtF(f.fecha).slice(0,5)} ${f.nombre}`).join(", ")}${cob.finDeSemanaLargo?" (fin de semana largo)":""}.`);
    const decidir = async (aprobar)=>{
      const mot = el("textarea",{maxlength:"300",placeholder: aprobar ? "Comentario (opcional)" : "Motivo del rechazo (obligatorio)"});
      const ok = el("button",{class:"btn "+(aprobar?"primary":"danger"),type:"button",text: aprobar ? "Aprobar" : "Rechazar"});
      const m = modal(el("div",{class:"grid"}, el("h2",{text:(aprobar?"Aprobar":"Rechazar")+" vacaciones · "+v.nombre}), el("p",{class:"lead",text:`${rangoVac(v.desde,v.hasta)} · ${v.dias} día${v.dias===1?"":"s"}${v.comentario?" · «"+v.comentario+"»":""}`}),
        avisos.length ? el("div",{class:"notice warn"}, el("b",{text:"Aviso de cobertura (informativo, no bloquea): "}), ...avisos.map(a=>el("div",{text:a}))) : el("div",{class:"notice ok",text:"Sin superposiciones ni feriados en el período."}),
        aprobar ? el("p",{class:"hint",text:"Mientras esté de vacaciones, la persona no cuenta como falta ni como fichada pendiente."}) : null,
        el("label",{class:"f"}, aprobar ? "Comentario" : "Motivo", mot), el("div",{class:"row"}, ok, el("button",{class:"btn",type:"button",text:"Volver",onclick:()=>m.cerrar()}))));
      ok.onclick = async ()=>{ if (!aprobar && !mot.value.trim()) return toast("Indicá el motivo del rechazo."); spinBtn(ok); try{ await apiS("resolverVacaciones", v.id, aprobar, mot.value); m.cerrar(); toast(aprobar?"✅ Vacaciones aprobadas":"Solicitud rechazada"); recargar(); }catch(e){ unspin(ok); toast(msgErr(e)); } };
    };
    lp.append(el("div",{class:"vitem pendiente"+(v.demorada?" demorada":"")}, el("div",{class:"vinfo"},
        el("b",{text:`${v.nombre} · ${rangoVac(v.desde,v.hasta)}`}), el("span",{text:`${v.dias} día${v.dias===1?"":"s"} ${v.modoDias==="apertura"?"de apertura":"corridos"} · pedida hace ${v.diasEsperando} día${v.diasEsperando===1?"":"s"}`}),
        v.comentario ? el("span",{class:"hint",text:"Comentario: "+v.comentario}) : null,
        v.demorada ? el("span",{class:"pill bad",text:"⏰ Más de 3 días sin respuesta"}) : null,
        ...avisos.map(a=>el("span",{class:"hint",text:a}))),
      el("div",{class:"row"}, el("button",{class:"btn sm primary",type:"button",text:"✔ Aprobar",onclick:()=>decidir(true)}), el("button",{class:"btn sm danger",type:"button",text:"✖ Rechazar",onclick:()=>decidir(false)}))));
  });
  if (!pend.length) lp.append(el("div",{class:"empty",text:"No hay solicitudes pendientes."}));
  body.append(el("div",{class:"card"}, el("h2",{}, "Solicitudes de vacaciones ", pend.length ? el("span",{class:"pill bad",text:pend.length+" pendiente"+(pend.length===1?"":"s")}) : null),
    el("p",{class:"lead",text:"Primero las pendientes (las más antiguas arriba). Antes de aprobar se muestra la cobertura del equipo y los feriados del período: es informativo, no bloquea."}), lp));
  // Calendario del equipo
  const periodos = D.lista.filter(v=>v.estado==="aprobada"||v.estado==="pendiente").map(v=>({desde:v.desde,hasta:v.hasta,nombre:v.nombre,estado:v.estado}));
  body.append(el("div",{class:"card"}, el("h2",{text:"Calendario del equipo"}), el("p",{class:"hint",text:"Verde: aprobadas · amarillo: pendientes · feriados marcados."}),
    calendarioVac({mes:hoy().slice(0,7), meses:2, feriados:D.feriados, periodos, soloLectura:true, diasOperativos:D.diasOperativos})));
  // Historial de decisiones (inmutable: cada decisión también queda en el Historial de la app)
  const fe = el("select",{}, el("option",{value:"",text:"Todas"}), ...["aprobada","rechazada","cancelada"].map(x=>el("option",{value:x,text:EST_VAC[x][0]})));
  const th = el("tbody");
  const pintarH = ()=>{ th.textContent=""; const L = resto.filter(v=>!fe.value||v.estado===fe.value);
    L.forEach(v=>th.append(el("tr",{}, el("td",{text:v.nombre}), el("td",{class:"mono",text:rangoVac(v.desde,v.hasta)}), el("td",{class:"n",text:v.dias}), el("td",{},pillVac(v.estado)), el("td",{text:v.decididoPor||""}), el("td",{class:"mono",text:v.decidido?fechaHora(v.decidido):""}), el("td",{text:v.motivo||v.comentario||""}))));
    if (!L.length) th.append(el("tr",{},el("td",{colspan:"7",class:"empty",text:"Sin decisiones registradas."}))); };
  fe.onchange = pintarH; pintarH();
  body.append(el("div",{class:"card"}, el("div",{class:"row"}, el("h2",{style:"margin:0",text:"Historial de decisiones"}), el("span",{class:"spacer"}), el("label",{class:"f inline"},"Estado",fe)),
    el("p",{class:"hint",text:"Quién decidió, cuándo, qué y por qué. No se puede editar ni borrar; cada decisión queda además en el Historial protegido de la app."}),
    el("div",{class:"tablewrap"}, el("table",{}, el("thead",{},el("tr",{}, ...["Persona","Fechas","Días","Estado","Decidió","Cuándo","Motivo / comentario"].map(x=>el("th",{text:x})))), th))));
}
/* ===================== 3.9zj · Cumpleaños del equipo =====================
   Cada uno carga su cumple (solo día y mes: no se guarda el año ni se muestra la edad). Los compañeros ven quién cumple en la semana
   y le dejan un saludo; el cumpleañero los ve recién el día de su cumple, al entrar a la app o al fichar. */
const MESES_C = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
const DIAS_C = ["domingo","lunes","martes","miércoles","jueves","viernes","sábado"];
const IDEAS_C = ["¡Feliz cumple! Que la pases bárbaro 🎉","¡Que se vengan muchas tortas! 🎂","Gracias por la buena onda de todos los días. ¡Feliz día! 💛",
  "¡Hoy no se ficha tristeza! Feliz cumple 🥳","¡Que este año venga con todo lo que te propongas! ✨","¡Feliz cumple! Hoy invitás vos las facturas 🥐😄",
  "Que tengas un día tan genial como vos 🌟","¡Salud por un año más de risas juntos! 🥂"];
const fCumple = f => { const d = new Date(f+"T12:00:00"); return `${DIAS_C[d.getDay()]} ${d.getDate()} de ${MESES_C[d.getMonth()]}`; };
const cuandoCumple = c => c.dias===0 ? "¡Hoy es su cumple!" : c.dias===1 ? "Mañana" : c.dias===-1 ? "Fue ayer" : c.dias<0 ? `Fue el ${fCumple(c.fecha)}` : `El ${fCumple(c.fecha)} · faltan ${c.dias} días`;
const NO_PEDIR_C = "hb39zj_cumple_no";

/** Bloque de cumpleaños. llamar(fn, ...args) hace la llamada con la sesión que corresponda (fichada o panel);
    alCambiar(C) recibe los datos nuevos; vigilar() se llama mientras la persona escribe (la sesión de fichada se cierra sola). */
function bloqueCumple(C, {llamar, alCambiar, vigilar, nombre}={}){
  const box = el("div",{class:"cumple39"});
  if (!C) return box;
  if (C.mios) box.append(fiestaCumple(C.mios, nombre));
  if (!C.miCumple){
    let no = 0; try{ no = Number(localStorage.getItem(NO_PEDIR_C)||0); }catch(e){}
    if (Date.now() - no > 30*86400000) box.append(pedirCumple(llamar, alCambiar, box));
  }
  if ((C.proximos||[]).length){
    const lista = el("div",{class:"cumple-lista39"});
    C.proximos.forEach(c=>lista.append(filaCumple(c, llamar, alCambiar, vigilar)));
    box.append(el("section",{class:"cumple-prox39","aria-label":"Cumpleaños del equipo"},
      el("h3",{text: C.proximos.some(c=>c.dias===0) ? "🎉 ¡Hoy hay cumple en el equipo!" : "🎂 Cumpleaños de esta semana"}), lista,
      el("p",{class:"hint",text:"Tu saludo le aparece el día de su cumple, cuando entre a la app. Solo lo ve esa persona."})));
  }
  if (C.miCumple){
    const [m,d] = C.miCumple.split("-").map(Number);
    const cambiar = el("button",{class:"btn sm ghost",type:"button",text:"Cambiar"});
    cambiar.onclick = ()=>{ const f = pedirCumple(llamar, alCambiar, box, C.miCumple); cambiar.parentElement.replaceWith(f); };
    box.append(el("p",{class:"hint cumple-mio39"}, `🎂 Tu cumple: ${d} de ${MESES_C[m-1]}. `, cambiar));
  }
  return box;
}
/** Tarjeta del cumpleañero: confeti y los saludos que le dejaron. */
function fiestaCumple(M, nombre){
  const conf = el("div",{class:"confeti39","aria-hidden":"true"});
  const cols = ["#ff5d8f","#ffc145","#5ec2ff","#7ee081","#b388ff","#ff8a5b"];
  for (let i=0;i<36;i++) conf.append(el("i",{style:`left:${Math.random()*100}%;background:${cols[i%cols.length]};animation-delay:${(Math.random()*1.6).toFixed(2)}s;animation-duration:${(2.6+Math.random()*1.8).toFixed(2)}s;transform:rotate(${Math.round(Math.random()*360)}deg)`}));
  const nom = nombre ? nombre.split(" ")[0] : "";
  const notas = M.notas||[];
  return el("section",{class:"fiesta39","aria-label":"Tu cumpleaños"}, conf,
    el("div",{class:"fiesta-cab39"}, el("span",{class:"torta39","aria-hidden":"true",text:"🎂"}),
      el("div",{}, el("h2",{text: M.hoy ? `¡Feliz cumple${nom?", "+nom:""}!` : `¡Feliz cumple atrasado${nom?", "+nom:""}!`}),
        el("p",{text: notas.length ? (notas.length===1 ? "Te dejaron 1 saludo:" : `Te dejaron ${notas.length} saludos:`) : "Todo el equipo de Hey Blackk te desea un día genial. 💛"}))),
    notas.length ? el("div",{class:"notas39"}, notas.map((n,i)=>el("figure",{class:"nota39",style:`--r:${[-2.5,1.8,-1.2,2.4,-1.8,1.1][i%6]}deg;--c:${["#fff3b0","#ffd6e0","#d4f1ff","#d9f7d6","#eadcff","#ffe2c9"][i%6]}`},
      el("blockquote",{text:n.texto}), el("figcaption",{text:"— "+n.de})))) : null);
}
/** Pedido amable de la fecha (día y mes). */
function pedirCumple(llamar, alCambiar, box, actual){
  const [m0,d0] = (actual||"").split("-").map(Number);
  const dia = el("select",{"aria-label":"Día"}, el("option",{value:"",text:"Día"}), ...Array.from({length:31},(_,i)=>el("option",{value:String(i+1).padStart(2,"0"),text:String(i+1),selected:d0===i+1?"":null})));
  const mes = el("select",{"aria-label":"Mes"}, el("option",{value:"",text:"Mes"}), ...MESES_C.map((t,i)=>el("option",{value:String(i+1).padStart(2,"0"),text:t,selected:m0===i+1?"":null})));
  const b = el("button",{class:"btn primary sm",type:"submit",text:"Guardar"});
  const no = actual ? null : el("button",{class:"btn sm ghost",type:"button",text:"Ahora no"});
  const f = el("form",{class:"pedir-cumple39",onsubmit:async e=>{ e.preventDefault();
      if (!dia.value || !mes.value) return toast("Elegí el día y el mes.");
      spinBtn(b,"Guardando…"); try{ const C = await llamar("miCumple", mes.value+"-"+dia.value); toast("🎂 ¡Listo! Tus compañeros se van a enterar el día de tu cumple."); alCambiar && alCambiar(C); }catch(x){ unspin(b); toast(msgErr(x)); } }},
    el("b",{text: actual ? "Cambiar tu cumple" : "🎂 ¿Cuándo es tu cumple?"}),
    actual ? null : el("span",{class:"hint",text:"Solo día y mes (sin el año). Así el equipo te puede saludar ese día."}),
    el("div",{class:"row"}, dia, mes, b, no));
  if (no) no.onclick = ()=>{ try{ localStorage.setItem(NO_PEDIR_C, String(Date.now())); }catch(e){} f.remove(); };
  return f;
}
/** Una persona que cumple: cuándo, cuántos saludos tiene y el formulario para dejarle el tuyo. */
function filaCumple(c, llamar, alCambiar, vigilar){
  const fila = el("div",{class:"cumple-fila39"+(c.dias===0?" hoy":"")});
  const btn = el("button",{class:"btn sm"+(c.miSaludo?"":" primary"),type:"button",text: c.miSaludo ? "✏️ Cambiar mi saludo" : "✍️ Dejale un saludo"});
  fila.append(el("div",{class:"cumple-dato39"}, el("span",{class:"ico39","aria-hidden":"true",text:c.dias===0?"🥳":"🎈"}),
      el("div",{}, el("b",{text:c.nombre}), el("small",{text:` · ${c.sucursal}`}), el("div",{class:"hint",text:cuandoCumple(c)+(c.saludos?` · ${c.saludos===1?"ya tiene 1 saludo":"ya tiene "+c.saludos+" saludos"}`:"")}))), btn);
  if (c.miSaludo) fila.append(el("p",{class:"mi-saludo39",text:`Tu saludo: «${c.miSaludo}»`}));
  btn.onclick = ()=>{
    if (fila.querySelector("form")) return;
    const ta = el("textarea",{maxlength:"280",rows:"3",placeholder:`Escribile algo lindo a ${c.nombre.split(" ")[0]}…`,"aria-label":`Saludo para ${c.nombre}`});
    ta.value = c.miSaludo || "";
    const cont = el("small",{class:"hint"}), upd = ()=>{ cont.textContent = `${ta.value.length}/280`; vigilar && vigilar(); };
    ta.oninput = upd; upd();
    const ideas = IDEAS_C.slice().sort(()=>Math.random()-0.5).slice(0,3);
    const chips = el("div",{class:"ideas39"}, el("span",{class:"hint",text:"Ideas:"}), ideas.map(t=>el("button",{class:"chip39",type:"button",text:t,onclick:()=>{ ta.value=t; upd(); ta.focus(); }})));
    const env = el("button",{class:"btn primary sm",type:"submit",text:"Enviar saludo 🎉"});
    const f = el("form",{class:"form-saludo39",onsubmit:async e=>{ e.preventDefault();
        if (!ta.value.trim()) return toast("Escribí tu saludo.");
        spinBtn(env,"Enviando…"); try{ const C = await llamar("dejarSaludo", c.uid, ta.value.trim()); toast(c.dias>0 ? `🎉 ¡Listo! ${c.nombre.split(" ")[0]} lo va a ver el día de su cumple.` : `🎉 ¡Listo! ${c.nombre.split(" ")[0]} ya lo puede ver.`); alCambiar && alCambiar(C); }catch(x){ unspin(env); toast(msgErr(x)); } }},
      ta, chips, el("div",{class:"row"}, env, cont, el("span",{class:"spacer"}), el("button",{class:"btn sm ghost",type:"button",text:"Cancelar",onclick:()=>f.remove()})));
    fila.append(f); ta.focus();
  };
  return fila;
}
/* ===================== Cierre diario ===================== */
const ALERTA_TXT = {cierre_pendiente:"Cierre pendiente", falta_ingreso:"Ventas sin ingreso registrado", ingresos_sin_cierre:"Ingresos sin cierre", ingreso_duplicado:"Ingreso duplicado", empleado_inactivo:"Ingreso posterior a una baja",
  feriado_confirmar:"Feriado: confirmar si abrió", cierre_en_cero:"Cargado en $ 0 (sin ventas)"};
function vCierre(main){
  const ini = hoy().slice(0,8)+"01";
  const de = el("input",{type:"date",value:ini}), ha = el("input",{type:"date",value:hoy()}), body = el("div",{class:"stack"});
  const cargar = async ()=>{ body.textContent=""; body.append(el("div",{class:"card empty"}, el("span",{class:"spin"})," Cargando…"));
    let r; try{ r = await apiS("getCierre", de.value, ha.value); }catch(e){ body.textContent=""; return body.append(el("div",{class:"card notice bad",text:msgErr(e)})); }
    body.textContent="";
    const s = r.sync;
    body.append(el("div",{class:"card"}, el("h3",{text:"🔄 Sincronización con la planilla (solo lectura)"}),
      !s ? el("p",{class:"lead",text:"Todavía no se leyó la planilla."}) : el("div",{class:"grid"},
        el("div",{class:"notice "+(s.ok?(s.errores&&s.errores.length?"warn":"ok"):"bad"),text: s.ok ? `Última lectura: ${fechaHora(s.ts)} · ${s.dias} días con cierre · ${s.nuevos} nuevos · ${s.cambiados} con cambios` : "Error: "+s.error}),
        s.archivo ? el("span",{class:"hint",text:`Archivo: ${s.archivo} · modificado ${fechaHora(s.modificado)}`}) : null,
        s.errores && s.errores.length ? el("details",{}, el("summary",{text:`⚠️ ${s.errores.length} observación(es) en la planilla (para corregir)`}), el("ul",{}, s.errores.map(x=>el("li",{text:x})))) : null,
        s.avisos && s.avisos.length ? el("details",{}, el("summary",{text:`ℹ️ ${s.avisos.length} aviso(s) informativo(s) (se importa igual)`}), el("ul",{}, s.avisos.map(x=>el("li",{text:x})))) : null),
      el("p",{class:"hint",text:"La app no modifica tu planilla: la lee, calcula el total del día (tarjetas + transferencia + efectivo) y guarda una copia de los importes en su propia base."}),
      el("button",{class:"btn primary",type:"button",text:"↻ Sincronizar ahora",onclick:async e=>{ spinBtn(e.target,"Leyendo planilla…"); try{ await apiS("sincronizarCierre"); cargar(); toast("Planilla leída"); }catch(x){ unspin(e.target); toast(msgErr(x)); } }})));
    const tb = el("tbody"); let tot={t:0,tr:0,e:0,x:0};
    r.cierres.forEach(c=>{ tot.t+=c.tarjetas; tot.tr+=c.transferencia; tot.e+=c.efectivo; tot.x+=c.total;
      const notas = el("td",{class:"hint"}); if (c.anterior) notas.append(`Cambió (antes ${money(c.anterior.total)}) `);
      if (c.feriado) notas.append(el("span",{class:"pill",title:c.feriado,text:"🎉 "+c.feriado})); if (c.noHabitual) notas.append(el("span",{class:"pill warn",text:"venta en día no habitual"})); if (c.total===0) notas.append(el("span",{class:"pill",text:"sin ventas"}));
      tb.append(el("tr",{class:c.total===0?"encero":null}, el("td",{class:"mono",text:fmtF(c.fecha)}), el("td",{text:["dom","lun","mar","mié","jue","vie","sáb"][new Date(c.fecha+"T12:00:00").getDay()]}),
        el("td",{class:"n",text:money(c.tarjetas)}), el("td",{class:"n",text:money(c.transferencia)}), el("td",{class:"n",text:money(c.efectivo)}), el("td",{class:"n"},el("b",{text:money(c.total)})), notas)); });
    if (!r.cierres.length) tb.append(el("tr",{},el("td",{colspan:"7",class:"empty",text:"Sin cierres en el período."})));
    else tb.append(el("tr",{class:"tot"}, el("td",{text:"Total"}), el("td",{}), el("td",{class:"n",text:money(tot.t)}), el("td",{class:"n",text:money(tot.tr)}), el("td",{class:"n",text:money(tot.e)}), el("td",{class:"n"},el("b",{text:money(tot.x)})), el("td",{})));
    body.append(el("div",{class:"card"}, el("h2",{text:"Cierres por fecha"}), el("div",{class:"tablewrap"}, el("table",{}, el("thead",{},el("tr",{}, ...["Fecha","Día","Tarjetas","Transferencia","Efectivo","Total","Notas"].map((x,i)=>el("th",{class:i>=2&&i<=5?"n":null,text:x})))), tb))));
    const al = r.alertas||[];
    const confirmarF = (fecha, est) => async e => { const b=e.currentTarget; spinBtn(b); try{ await apiS("confirmarFeriado", fecha, est); toast(est==="cerrado"?"Marcado: estuvo cerrado":"Marcado: abrió (cierre pendiente de carga)"); cargar(); }catch(x){ unspin(b); toast(msgErr(x)); } };
    body.append(el("div",{class:"card"}, el("h3",{text:"🔎 Alertas para revisión"}),
      el("p",{class:"hint",text:"Un cierre de ventas no demuestra quién estuvo presente. Estas diferencias son para revisar, no conclusiones de incumplimiento."+(vacOK()?" Quien está de vacaciones aprobadas no figura como falta.":"")}),
      al.length ? el("ul",{class:"action"}, al.map(a=>el("li",{class:a.tipo}, el("span",{class:"mono",text:fmtF(a.fecha)}), el("span",{}, el("b",{text:(ALERTA_TXT[a.tipo]||a.tipo)+": "}), a.detalle,
        a.tipo==="feriado_confirmar" ? el("span",{class:"row",style:"margin-top:6px"}, el("button",{class:"btn sm",type:"button",text:"Estuvo cerrado",onclick:confirmarF(a.fecha,"cerrado")}), el("button",{class:"btn sm primary",type:"button",text:"Abrió",onclick:confirmarF(a.fecha,"abierto")})) : null)))) : el("p",{class:"lead",text:"Sin alertas en el período."})));
  };
  [de,ha].forEach(x=>x.onchange=cargar);
  main.append(el("div",{class:"card filters"}, el("div",{class:"grid2"}, el("label",{class:"f"},"Desde",de), el("label",{class:"f"},"Hasta",ha))), body);
  cargar();
}

/* ===================== Historial ===================== */
function vHistorial(main){
  const de = el("input",{type:"date",value:hoy().slice(0,8)+"01"}), ha = el("input",{type:"date",value:hoy()}), q = el("input",{type:"search",placeholder:"Buscar usuario, acción o detalle"});
  const body = el("div",{class:"stack"}), ver = el("div");
  const cargar = async ()=>{ body.textContent=""; let L; try{ L = await apiS("listarHistorial", de.value, ha.value, q.value); }catch(e){ return body.append(el("div",{class:"card notice bad",text:msgErr(e)})); }
    const tb = el("tbody"); L.forEach(h=>tb.append(el("tr",{}, el("td",{class:"mono",text:fechaHora(h.ts)}), el("td",{text:h.usuario}), el("td",{text:h.accion.replace(/_/g," ")}),
      el("td",{},el("span",{class:"pill "+(/error/.test(h.resultado)?"bad":/alerta/.test(h.resultado)?"warn":h.resultado==="ok"?"ok":""),text:h.resultado})), el("td",{class:"mono hint",text:h.ref}), el("td",{text:h.detalle}))));
    if (!L.length) tb.append(el("tr",{},el("td",{colspan:"6",class:"empty",text:"Sin eventos en el período."})));
    body.append(el("div",{class:"card"}, el("p",{class:"lead",text:`${L.length} evento(s) · hora del servidor`}), el("div",{class:"tablewrap"}, el("table",{}, el("thead",{},el("tr",{}, ...["Fecha y hora","Usuario","Acción","Resultado","Registro","Detalle"].map(x=>el("th",{text:x})))), tb)))); };
  [de,ha].forEach(x=>x.onchange=cargar); q.addEventListener("change",cargar);
  main.append(el("div",{class:"card filters"}, el("div",{class:"grid2"}, el("label",{class:"f"},"Desde",de), el("label",{class:"f"},"Hasta",ha), el("label",{class:"f"},"Buscar",q)),
    el("div",{class:"row"}, el("button",{class:"btn",type:"button",text:"🔐 Verificar integridad",onclick:async e=>{ spinBtn(e.target,"Verificando…");
      try{ const r = await apiS("verificarHistorial"); ver.textContent=""; ver.append(el("div",{class:"notice "+(r.ok?"ok":"bad"),text: r.ok ? `✅ Historial íntegro: ${r.eventos} eventos encadenados sin alteraciones.` : `⚠️ Se detectó una alteración en el evento n.º ${r.rotoEn} (${r.ts?fechaHora(r.ts):""}). Revisá quién tiene acceso a la planilla.`})); }
      catch(x){ toast(msgErr(x)); } finally{ unspin(e.target); } }}), el("span",{class:"hint",text:"Cada evento queda encadenado con el anterior: si alguien edita o borra uno, la verificación lo detecta."})), ver), body);
  cargar();
}

/* ===================== Novedades de RR. HH. ===================== */
const TIPO_RH = {llegada_tarde:"Llegada tarde",inasistencia:"Inasistencia",salida_anticipada:"Salida anticipada",horas_extra:"Horas extra (desde casa)",otra:"Otra"};
async function vRRHH(main){
  const body = el("div",{class:"stack"}); main.append(body);
  body.append(el("div",{class:"card empty"}, el("span",{class:"spin"})," Cargando…"));
  let L, P=[]; try{ [L, P] = await Promise.all([apiS("listarNovedades"), tiene("personal") ? apiS("listarPersonal") : []]); }catch(e){ body.textContent=""; return body.append(el("div",{class:"card notice bad",text:msgErr(e)})); }
  body.textContent="";
  if (P.length){
    const u = el("select",{}, ...P.filter(x=>x.estado==="activo").sort((a,b)=>a.nombre.localeCompare(b.nombre)).map(x=>el("option",{value:x.id,text:x.nombre})));
    const t = el("select",{}, ...Object.entries(TIPO_RH).map(([v,x])=>el("option",{value:v,text:x}))), f = el("input",{type:"date",value:hoy(),max:hoy()}), d = el("textarea",{maxlength:"400",placeholder:"Detalle"});
    const b = el("button",{class:"btn primary",type:"submit",text:"Registrar novedad"});
    body.append(el("form",{class:"card",onsubmit:async e=>{ e.preventDefault(); spinBtn(b); try{ await apiS("crearNovedad",{uid:u.value,tipo:t.value,fecha:f.value,detalle:d.value}); main.textContent=""; route(); toast("Novedad registrada"); }catch(x){ unspin(b); toast(msgErr(x)); } }},
      el("h2",{text:"Nueva novedad"}), el("div",{class:"grid2"}, el("label",{class:"f"},"Empleado",u), el("label",{class:"f"},"Tipo",t), el("label",{class:"f"},"Fecha",f)), el("label",{class:"f"},"Detalle",d), b));
  }
  { const ct = cardTardanzasRRHH39(L, ()=>{ main.textContent=""; route(); }); if (ct) body.append(ct); }   // 3.9zm
  const tb = el("tbody");
  L.forEach(n=>{ const sel = el("select",{"aria-label":"Estado"}, ...["abierta","justificada","no_justificada","cerrada"].map(v=>el("option",{value:v,text:v.replace("_"," "),selected:n.estado===v})));
    sel.onchange = async ()=>{ try{ await apiS("actualizarNovedad", n.id, sel.value, ""); toast("Estado actualizado"); }catch(e){ toast(msgErr(e)); sel.value=n.estado; } };
    tb.append(el("tr",{}, el("td",{class:"mono",text:fmtF(n.fecha)}), el("td",{text:n.nombre}), el("td",{text:TIPO_RH[n.tipo]||n.tipo}), el("td",{text:n.detalle||""}),
      el("td",{text:n.origen==="derivada_de_ingresos"?"Derivada de ingresos":n.origen==="fichada"?"Detectada al fichar":"Manual"}), el("td",{text:n.creadoPor||""}), el("td",{},sel))); });
  if (!L.length) tb.append(el("tr",{},el("td",{colspan:"7",class:"empty",text:"Sin novedades."})));
  body.append(el("div",{class:"card"}, el("h2",{text:"Novedades"}), el("p",{class:"lead",text:"Circuito separado de la fichada: las alertas de ingreso no se convierten solas en novedades."}),
    el("div",{class:"tablewrap"}, el("table",{}, el("thead",{},el("tr",{}, ...["Fecha","Empleado","Tipo","Detalle","Origen","Cargó","Estado"].map(x=>el("th",{text:x})))), tb))));
}

/* ===================== Otros ===================== */
let promptInstalar = null;
addEventListener("beforeinstallprompt", e=>{ e.preventDefault(); promptInstalar=e; });
function vOtros(main){
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  main.append(el("div",{class:"card"}, el("h2",{text:"📲 Instalar la app en el teléfono"}),
    el("p",{class:"lead",text: ios ? "En iPhone: abrí este link en Safari → botón Compartir → «Agregar a inicio»." : "En Android: tocá Instalar (o menú ⋮ → «Instalar app» / «Agregar a pantalla principal»)."}),
    el("div",{class:"row"}, el("button",{class:"btn primary",type:"button",text:"Instalar",onclick:async()=>{ if (promptInstalar){ promptInstalar.prompt(); promptInstalar=null; } else toast(ios?"Usá Compartir → Agregar a inicio":"Usá el menú del navegador → Instalar app"); }}),
      el("button",{class:"btn",type:"button",text:"📋 Copiar link de la app",onclick:()=>copiar(location.origin+location.pathname,"Link copiado")}))));
  if (S.user){
    const largo = S.user.largoPin||6;
    const a = el("input",{type:"password",inputmode:"numeric",maxlength:"6",placeholder:"PIN actual"}), n = el("input",{type:"password",inputmode:"numeric",maxlength:String(largo),placeholder:`PIN nuevo (${largo} números)`}), n2 = el("input",{type:"password",inputmode:"numeric",maxlength:String(largo),placeholder:"Repetí el PIN nuevo"});
    const b = el("button",{class:"btn primary",type:"submit",text:"Cambiar PIN"});
    main.append(el("form",{class:"card",onsubmit:async e=>{ e.preventDefault(); if (n.value!==n2.value) return toast("Los PIN nuevos no coinciden.");
        spinBtn(b); try{ await api("cambiarMiPin", S.token, a.value, n.value); toast("✅ PIN cambiado. Volvé a ingresar."); salir(); }catch(x){ unspin(b); toast(msgErr(x)); } }},
      el("h2",{text:"🔑 Cambiar mi PIN"}), el("p",{class:"lead",text:"Al cambiarlo se cierran tus sesiones abiertas en otros equipos."}), el("div",{class:"grid2"}, a, n, n2), b));
  }
  main.append(el("div",{class:"card"}, el("h2",{text:"🔒 Privacidad y uso de fotos"}),
    el("ul",{class:"action"}, el("li",{text:"La foto de la fichada se usa solo para validar el registro de asistencia. La ven únicamente responsables autorizados y se borra automáticamente pasado el plazo de conservación (90 días)."}),
      el("li",{text:"La ubicación se toma una sola vez, en el momento de fichar, para validar que estés en tu sucursal. No hay seguimiento. Sin ubicación (o lejos del local) el fichaje no se registra y podés pedir un fichaje manual, que aprueba un jefe."}),
      el("li",{text:"La distancia y la hora las calcula el servidor (no se toma la hora del celular). Tu ubicación solo la ven los jefes."}),
      el("li",{text:"La app no usa reconocimiento facial. Una foto, por sí sola, no prueba identidad, hora ni ubicación: es un dato de apoyo."}),
      el("li",{text:"Cada persona solo puede ver sus propios registros. Toda acción queda en un historial protegido."}))));
}

/* ===================== Configuración ===================== */
async function vConfig(main){
  const body = el("div",{class:"stack"}); main.append(body);
  let c; try{ c = await apiS("getConfig"); }catch(e){ return body.append(el("div",{class:"card notice bad",text:msgErr(e)})); }
  const guardar = async (datos, b)=>{ spinBtn(b,"Guardando…"); try{ c = Object.assign(c, await apiS("setConfig", datos)); toast("✅ Configuración guardada"); }catch(e){ toast(msgErr(e)); } finally{ unspin(b); } };
  // 3.4 · Fichaje: las ubicaciones están por sucursal (pestaña Sucursales del módulo Fichaje y horas, o la hoja «Sucursales»)
  const red = el("select",{"aria-label":"Redondeo"}, ...[[1,"Al minuto"],[5,"A 5 minutos"],[10,"A 10 minutos"],[15,"A 15 minutos"]].map(([v,t])=>el("option",{value:v,text:t,selected:Number(c.redondeoMin||1)===v})));
  const gpm = el("input",{type:"number",min:"20",max:"500",value:c.precisionMax||100}), gpr = el("input",{type:"number",min:"5",max:"500",value:c.precisionRevisar||50});
  const au = el("textarea",{maxlength:"600"}); au.value = c.avisoUbicacion||"";
  const bU = el("button",{class:"btn primary",type:"button",text:"Guardar"});
  bU.onclick = ()=>guardar({redondeoMin:Number(red.value), precisionMax:Number(gpm.value), precisionRevisar:Number(gpr.value), avisoUbicacion:au.value}, bU);
  const inc = (c.sucursales||[]).filter(x=>x.activa && x.incompleta.length);
  body.append(el("div",{class:"card"}, el("h2",{text:"📍 Fichaje: sucursales, precisión y horas"}),
    el("p",{class:"lead",text:`Sucursales: ${(c.sucursales||[]).map(x=>x.nombre+(x.incompleta.length?" (incompleta)":"")).join(", ")||"—"}. Se editan en Fichaje y horas → Sucursales, o directamente en la hoja «Sucursales» de la planilla.`}),
    inc.length ? el("div",{class:"notice bad",text:"⚠️ Sucursales con datos faltantes: "+inc.map(x=>x.nombre+" ("+x.incompleta.join(", ")+")").join(" · ")+". Nadie de esas sucursales puede fichar con ubicación hasta completarlas."}) : null,
    el("div",{class:"row"}, el("a",{class:"btn",href:"#/ingresos/sucursales",text:"🏬 Ir a Sucursales"})),
    el("div",{class:"grid2"}, el("label",{class:"f"},"Redondeo de horas por día",red), el("label",{class:"f"},"Precisión máxima del GPS (m) para fichar",gpm), el("label",{class:"f"},"Precisión a partir de la cual queda «para revisar» (m)",gpr)),
    el("label",{class:"f"},"Aviso de ubicación (se muestra la primera vez que alguien ficha)",au), bU));
  // Fichada y retención
  const dias = [1,2,3,4,5,6,0].map(d=>{ const x=el("input",{type:"checkbox",value:d,checked:c.diasOperativos.includes(d)}); return el("label",{class:"chk"},x," "+["Domingo","Lunes","Martes","Miércoles","Jueves","Viernes","Sábado"][d]); });
  const fo = el("input",{type:"checkbox",checked:true,disabled:true}),   /* 3.9zz10 · siempre obligatoria */ ub = el("input",{type:"checkbox",checked:c.ubicacionObligatoria!==false}), ri = el("input",{type:"number",min:"7",max:"3650",value:c.retencionIngresosDias}), ra = el("input",{type:"number",min:"1",max:"120",value:c.retencionAuditoriasMeses});
  const vd = el("select",{}, el("option",{value:"corridos",text:"Días corridos",selected:c.vacacionesDias!=="apertura"}), el("option",{value:"apertura",text:"Solo días de apertura (sin feriados)",selected:c.vacacionesDias==="apertura"}));
  const av = el("textarea",{maxlength:"600"}); av.value=c.avisoFotos;
  const bF = el("button",{class:"btn primary",type:"button",text:"Guardar"});
  bF.onclick = ()=>guardar({diasOperativos:dias.map(l=>l.querySelector("input")).filter(x=>x.checked).map(x=>Number(x.value)), fotoIngresoObligatoria:fo.checked, ubicacionObligatoria:ub.checked, vacacionesDias:vd.value, retencionIngresosDias:Number(ri.value), retencionAuditoriasMeses:Number(ra.value), avisoFotos:av.value}, bF);
  body.append(el("div",{class:"card"}, el("h2",{text:"🕘 Fichada, fotos y conservación"}), el("h3",{text:"Días de apertura generales (los usa cada sucursal que no tenga los suyos)"}), el("div",{class:"chkgrid"},dias),
    el("label",{class:"chk"},fo," Foto obligatoria al fichar (siempre: se saca en el momento con la cámara de la app)"),
    el("label",{class:"chk"},ub," Ubicación obligatoria al fichar (sin ubicación o fuera del radio, la fichada se rechaza y se ofrece el fichaje manual)"),
    vacOK() ? el("label",{class:"f"},"Cómo se cuentan los días de vacaciones",vd) : null,
    el("div",{class:"grid2"}, el("label",{class:"f"},"Conservar fotos de fichada (días)",ri), el("label",{class:"f"},"Conservar fotos de auditoría (meses)",ra)),
    el("label",{class:"f"},"Aviso al personal sobre el uso de fotos",av),
    el("p",{class:"hint",text:`Al vencer el plazo las fotos van a la papelera de Drive. Los registros (fecha, hora, estado) se conservan. Última limpieza automática: ${c.ultimaPurga?fmtF(c.ultimaPurga):"todavía no"}.`}), bF));
  // Objetivos y alertas
  const meses = (()=>{ const out=[], d=new Date(); d.setDate(1); d.setMonth(d.getMonth()-2); for(let i=0;i<8;i++){ out.push(d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")); d.setMonth(d.getMonth()+1); } return out; })();
  const obj = meses.map(m=>{ const x=el("input",{type:"number",min:"0",step:"1000",value:(c.objetivos||{})[m]||"",placeholder:"Sin objetivo","data-m":m}); return el("label",{class:"f"},cap(mesNom(m)),x); });
  const ac = c.alertasCom||{};
  const a1=el("input",{type:"number",min:"1",max:"90",value:ac.caidaPct}), a2=el("input",{type:"number",min:"1",max:"60",value:ac.mixPp}), a3=el("input",{type:"number",min:"2",max:"15",value:ac.minDias}), a4=el("input",{type:"number",min:"26",max:"90",value:ac.concentracionPct}), a5=el("input",{type:"number",min:"1",max:"90",value:ac.mesBajoPct==null?10:ac.mesBajoPct});
  const bO = el("button",{class:"btn primary",type:"button",text:"Guardar objetivos y alertas"});
  bO.onclick = ()=>{ const o = Object.assign({}, c.objetivos||{}); obj.forEach(l=>{ const x=l.querySelector("input"); if (x.value) o[x.dataset.m]=Number(x.value); else delete o[x.dataset.m]; });
    guardar({objetivos:o, alertasCom:{caidaPct:a1.value,mixPp:a2.value,minDias:a3.value,concentracionPct:a4.value,mesBajoPct:a5.value}}, bO); };
  body.append(el("div",{class:"card"}, el("h2",{text:"🎯 Objetivos de venta y alertas comerciales"}), el("h3",{text:"Objetivo mensual de facturación ($)"}), el("div",{class:"grid2"},obj),
    el("h3",{style:"margin-top:12px",text:"Umbrales de alertas"}), el("div",{class:"grid2"}, el("label",{class:"f"},"Caída de venta que alerta (%)",a1), el("label",{class:"f"},"Cambio de mix que alerta (puntos)",a2),
      el("label",{class:"f"},"Mínimo de días con cierre para comparar",a3), el("label",{class:"f"},"Concentración en un día que alerta (%)",a4), el("label",{class:"f"},"Mes bajo: % por debajo del mes anterior o del año",a5)), bO));
  // 3.3 · Feriados y excepciones
  body.append(cardFeriadosConfig(c.feriados, nuevo=>{ c.feriados=nuevo; main.textContent=""; route(); }));
  // 3.9y · Templete (Dropbox) por link compartido: se pega una vez; la app lo lee en vivo en cada actualización (solo lectura).
  const tl = el("input",{type:"url",placeholder:c.templeteLinkOk?"Link guardado (…"+c.templeteLinkFin+"). Pegá otro para cambiarlo":"https://www.dropbox.com/scl/fi/…",maxlength:"400",autocomplete:"off"});
  const bT = el("button",{class:"btn primary",type:"button",text:"Guardar link"});
  bT.onclick = ()=>{ const v = tl.value.trim(); if (!v) return toast("Pegá el link del Templete."); guardar({templeteLink:v}, bT); };
  const bTq = c.templeteLinkOk ? el("button",{class:"btn",type:"button",text:"Quitar link",onclick:async()=>{ if (await confirmar("¿Quitar el link del Templete? La app vuelve a leer la copia de la conexión de Dropbox.","Quitar")) guardar({templeteLink:""}, bTq); }}) : null;
  body.append(el("div",{class:"card"}, el("h2",{text:"📗 Templete (Dropbox)"}),
    el("p",{class:"lead",text:"Pegá el link compartido del Templete (el que te mandaron por mail). La app descarga el archivo para leerlo en cada actualización: no lo modifica. El link queda guardado solo en el servidor."}),
    el("p",{class:"hint",text: c.templeteLinkOk ? "✅ Link configurado: se lee el Templete en vivo." : "Sin link: se usa la copia de la conexión de Dropbox."}),
    el("label",{class:"f"},"Link del Templete",tl), el("div",{class:"row"}, bT, bTq)));
  // Integración Drive
  const fid = el("input",{type:"text",value:c.cierreFileId,maxlength:"100"}), bD = el("button",{class:"btn primary",type:"button",text:"Guardar"});
  bD.onclick = ()=>guardar({cierreFileId:fid.value.trim()}, bD);
  const s = c.cierreSync;
  body.append(el("div",{class:"card"}, el("h2",{text:"🔗 Integración con Google Drive"}),
    el("p",{class:"lead",text:"Planilla de cierre de Palermo (solo lectura). Se identifica por su ID de archivo en Drive."}), el("label",{class:"f"},"ID del archivo",fid),
    el("p",{class:"hint",text: s ? `Última lectura: ${fechaHora(s.ts)} · ${s.ok?"correcta":"con error: "+s.error}` : "Sin lecturas todavía."}), bD));
  // Parámetros de auditoría (los existentes)
  const p = S.params, inp = (v,a)=>el("input",Object.assign({type:"number",value:v},a||{}));
  const pe=inp(p.promExc,{step:"0.1",min:"1",max:"5"}), pa=inp(p.promAdv,{step:"0.1",min:"1",max:"5"}), pm=inp(p.maxInf,{min:"0"}), pd=inp(p.diasMax,{min:"0"});
  const t1=el("textarea",{maxlength:"500"}), t2=el("textarea",{maxlength:"500"}), t3=el("textarea",{maxlength:"500"}); t1.value=p.mExc; t2.value=p.mAdv; t3.value=p.mRec;
  const bP = el("button",{class:"btn primary",type:"button",text:"Guardar parámetros"});
  bP.onclick = async ()=>{ spinBtn(bP); try{ S.params={...DEF,...await apiS("setParams",{promExc:pe.value,promAdv:pa.value,maxInf:pm.value,diasMax:pd.value,mExc:t1.value,mAdv:t2.value,mRec:t3.value})}; toast("✅ Parámetros guardados"); }catch(e){ toast(msgErr(e)); } finally{ unspin(bP); } };
  body.append(el("div",{class:"card"}, el("h2",{text:"📋 Parámetros de auditoría"}),
    el("div",{class:"grid2"}, el("label",{class:"f"},"Promedio mínimo «Excelente»",pe), el("label",{class:"f"},"Promedio mínimo «Advertencia»",pa), el("label",{class:"f"},"Infracciones máx. para «Advertencia»",pm), el("label",{class:"f"},"Días máx. de pedido sin retirar",pd)),
    el("label",{class:"f"},"✅ Mensaje Excelente",t1), el("label",{class:"f"},"⚠️ Mensaje Advertencia",t2), el("label",{class:"f"},"❌ Mensaje Reclamo",t3), bP));
  body.append(el("div",{class:"card"}, el("h2",{text:"👥 Usuarios, roles y permisos"}), el("p",{class:"lead",text:"Se administran en Empleados → Personal: alta, baja, PIN, rol y permisos por módulo."}),
    el("button",{class:"btn",type:"button",text:"Ir a Personal",onclick:()=>ir("empleados")})));
}

/* 3.3 · Configuración → Feriados de Argentina y excepciones del calendario (feriados de CABA, inventario, eventos = local cerrado). */
function cardFeriadosConfig(F, alCambiar){
  const card = el("div",{class:"card"}, el("h2",{text:"📅 Feriados y excepciones"}));
  if (!F){ card.append(el("p",{class:"lead",text:"Sin datos de feriados."})); return card; }
  const sy = F.sync;
  const estado = !sy ? "Todavía no se descargaron los feriados." : sy.ok ? `✅ Conectado: ${sy.nombreFuente||sy.fuente} · última actualización ${fechaHora(sy.ts)} · ${sy.total} feriados de ${sy.anios.join(" y ")}` :
    `⚠️ No pude actualizar los feriados, usando la última lista guardada${sy.ultimaOk?" (del "+new Date(sy.ultimaOk).toLocaleDateString("es-AR")+")":""}. Fuentes probadas: ${(sy.intentos||[]).map(i=>i.fuente+(i.ok?" ✓":" ✗")).join(", ")}.`;
  const bA = el("button",{class:"btn",type:"button",text:"↻ Actualizar feriados ahora",onclick:async e=>{ spinBtn(e.currentTarget,"Consultando…"); try{ const r = await apiS("actualizarFeriados"); toast(r.sync&&r.sync.ok?"Feriados actualizados":"No se pudo actualizar: se mantiene la lista guardada"); alCambiar(r); }catch(x){ unspin(e.currentTarget); toast(msgErr(x)); } }});
  card.append(el("div",{class:"notice "+(!sy?"":sy.ok?"ok":"warn"),text:estado}), el("p",{class:"hint",text:"Fuentes públicas y gratuitas, en orden: ArgentinaDatos → Nager.Date → nolaborables.com.ar. Se actualizan solas una vez por semana (activador) y también si pasaron más de 7 días."}), bA);
  const prox = (F.lista||[]).filter(f=>f.fecha>=hoy() && f.origen==="api").slice(0,8);
  card.append(el("h3",{text:"Próximos feriados nacionales"}), prox.length ? el("div",{class:"tablewrap"}, el("table",{class:"compact"}, el("thead",{},el("tr",{}, ...["Fecha","Día","Feriado","Tipo","Palermo"].map(x=>el("th",{text:x})))),
    el("tbody",{}, prox.map(f=>el("tr",{}, el("td",{class:"mono",text:fmtF(f.fecha)}), el("td",{text:f.dia+(f.abre?" (abre)":"")}), el("td",{text:f.nombre}), el("td",{text:f.tipo}), el("td",{text:f.palermo?(f.palermo==="cerrado"?"Estuvo cerrado":"Abrió"):(f.abre?"a confirmar después del día":"—")})))))) : el("p",{class:"lead",text:"Sin feriados cargados."}));
  // Excepciones
  const fe = el("input",{type:"date"}), mo = el("input",{type:"text",maxlength:"80",placeholder:"Motivo (feriado de CABA, inventario, evento…)"}), bE = el("button",{class:"btn primary",type:"button",text:"➕ Agregar excepción"});
  bE.onclick = async ()=>{ if (!fe.value||!mo.value.trim()) return toast("Completá fecha y motivo."); spinBtn(bE); try{ const r = await apiS("agregarExcepcion", fe.value, mo.value); toast("Excepción agregada: ese día cuenta como cerrado"); alCambiar(r); }catch(x){ unspin(bE); toast(msgErr(x)); } };
  const te = el("tbody"); (F.excepciones||[]).forEach(x=>te.append(el("tr",{}, el("td",{class:"mono",text:fmtF(x.fecha)}), el("td",{text:x.dia}), el("td",{text:x.nombre}), el("td",{text:x.confirmadoPor||""}),
    el("td",{}, el("button",{class:"btn sm danger",type:"button",text:"Quitar",onclick:async e=>{ if (!(await confirmar(`¿Quitar la excepción del ${fmtF(x.fecha)}?`,"Quitar",true))) return; try{ const r = await apiS("quitarExcepcion", x.fecha); toast("Excepción quitada"); alCambiar(r); }catch(err){ toast(msgErr(err)); } }})))));
  if (!(F.excepciones||[]).length) te.append(el("tr",{},el("td",{colspan:"5",class:"empty",text:"Sin excepciones. Un día de excepción se trata como local cerrado: no es cierre pendiente ni cuenta en promedios ni proyección."})));
  card.append(el("h3",{style:"margin-top:12px",text:"Excepciones (días cerrados que no son feriado nacional)"}), el("div",{class:"grid2"}, el("label",{class:"f"},"Fecha",fe), el("label",{class:"f"},"Motivo",mo)), bE,
    el("div",{class:"tablewrap",style:"margin-top:10px"}, el("table",{class:"compact"}, el("thead",{},el("tr",{}, ...["Fecha","Día","Motivo","Cargó",""].map(x=>el("th",{text:x})))), te)));
  return card;
}
/* ---------- Arranque ---------- */
document.querySelectorAll("img.logo").forEach(i=>i.src=LOGO);
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(()=>{});
/* 3.9g · Auto-actualización: si hay una versión nueva publicada, se borra la copia guardada y se recarga (una vez por versión). */
const APP_V = "3.9zz42";
(async()=>{ try{ const r = await fetch("version.json?t="+Date.now(),{cache:"no-store"}); if(!r.ok) return; const v = (await r.json()).v;
  if (v && v !== APP_V){ let ya=null; try{ ya=sessionStorage.getItem("hb_upd"); }catch(e){} if (ya===v) return; try{ sessionStorage.setItem("hb_upd", v); }catch(e){}
    try{ if (navigator.serviceWorker){ const rs = await navigator.serviceWorker.getRegistrations(); await Promise.all(rs.map(x=>x.unregister())); } }catch(e){}
    try{ const ks = await caches.keys(); await Promise.all(ks.map(k=>caches.delete(k))); }catch(e){}
    try{ await Promise.all(["./","index.html","app.js","config.js","sw.js"].map(u=>fetch(u,{cache:"reload"}).catch(()=>null))); }catch(e){}
    location.replace(location.pathname+"?v="+encodeURIComponent(v)+location.hash); } }catch(e){} })();
document.addEventListener("visibilitychange",()=>{ if(document.visibilityState==="visible"){ fetch("version.json?t="+Date.now(),{cache:"no-store"}).then(r=>r.json()).then(j=>{ if(j.v&&j.v!==APP_V){ let ya=null; try{ya=sessionStorage.getItem("hb_upd");}catch(e){} if(ya!==j.v) location.reload(); } }).catch(()=>{}); } });
iniciar();
})();
