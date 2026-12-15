class MinStack {
  constructor() {
    this.stack = [];     // asıl elemanlar
    this.minStack = [];  // minimum değerlerin geçmişi, en üstü şu anki minimum
  }

  push(val) {
    this.stack.push(val);
    // ilk eleman ya da şu anki minimumdan küçük/eşitse minimum geçmişine de ekle
    if (this.minStack.length === 0 || val <= this.getMin()) {
      this.minStack.push(val);
    }
  }

  pop() {
    const poppedValue = this.stack.pop();
    // çıkan eleman şu anki minimumsa, minimum geçmişinden de çıkar
    if (poppedValue === this.getMin()) {
      this.minStack.pop();
    }
  }

  top() {
    return this.stack[this.stack.length - 1];
  }

  getMin() {
    return this.minStack[this.minStack.length - 1];
  }
}

// Test 1: temel örnek
const s = new MinStack();
s.push(5);
s.push(3);
s.push(7);
console.log(s.getMin()); // 3
s.pop();                 // 7 çıktı
console.log(s.getMin()); // 3
s.pop();                 // 3 çıktı
console.log(s.getMin()); // 5
console.log(s.top());    // 5

// Test 2: tekrar eden minimum (<= neden gerekli)
const t = new MinStack();
t.push(2);
t.push(2);
t.pop();
console.log(t.getMin()); // 2