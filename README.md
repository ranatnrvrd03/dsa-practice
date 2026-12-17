#DSA Practice

JavaScript ile veri yapıları ve algoritma soruları (NeetCode 150).

| # | Soru | Konu | Yaklaşım | Zaman | Alan |

|---|------|------|----------|-------|------|

| 1 | [Contains Duplicate](array-hashing/contains-duplicates.js) | Arrays & Hashing | Set ile görüleni tut | O(n) | O(n) |

| 2 | [Valid Anagram](array-hashing/valid-anagram.js) | Arrays & Hashing | Harf sayma (nesne) | O(n) | O(1) |

| 3 | [Two Sum](array-hashing/two-sum.js) | Arrays & Hashing | Map ile tamamlayıcıyı ara | O(n) | O(n) |

| 4 | [Group Anagrams](array-hashing/group-anagrams.js) | Arrays & Hashing | Sıralı harfler = anahtar | O(n·k log k) | O(n·k) |

| 5 | [Top K Frequent Elements](array-hashing/top-k-frequent.js) | Arrays & Hashing | Map ile say + sırala | O(n log n) | O(n) |

| 6 | [Product of Array Except Self](array-hashing/product-except-self.js) | Arrays & Hashing | Sol çarpım × sağ çarpım | O(n) | O(1) |

| 7 | [Valid Parentheses](stack/valid-parentheses.js) | Stack | Açılışı push, kapanışta pop + eşleştir | O(n) | O(n) |

| 8 | [Min Stack](stack/min-stack.js) | Stack | Minimum geçmişini ikinci stack'te tut | O(1) | O(n) |

| 9 | [Evaluate Reverse Polish Notation](stack/eval-rpn.js) | Stack | Sayıyı push, işlemde son ikisini pop | O(n) | O(n) |

| 10 | [Daily Temperatures](stack/daily-temperatures.js) | Stack | Monotonic stack, gün numarası tut | O(n) | O(n) |

| 11 | [Car Fleet](stack/car-fleet.js) | Stack | Konuma göre sırala, öndeki filonun süresiyle karşılaştır | O(n log n) | O(n) |

| 12 | [Remove All Adjacent Duplicates](stack/remove-duplicates.js) | Stack | Üstteki aynıysa pop, değilse push | O(n) | O(n) |

| 13 | [Implement Queue using Stacks](queue/queue-using-stacks.js) | Queue | Giriş/çıkış stack'i, boşalınca ters çevir | O(1) amortize | O(n) |