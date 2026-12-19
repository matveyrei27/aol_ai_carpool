"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MinHeap = void 0;
;
class MinHeap {
    items = [];
    swap(i, j) {
        [this.items[i], this.items[j]] = [this.items[j], this.items[i]];
    }
    push(item) {
        this.items.push(item);
        let i = this.items.length - 1;
        while (i > 0) {
            const parent = Math.floor((i - 1) / 2);
            if (this.items[parent].priority <= this.items[i].priority)
                break;
            this.swap(parent, i);
            i = parent;
        }
    }
    pop() {
        if (this.items.length === 0)
            return undefined;
        const result = this.items[0];
        const last = this.items.pop();
        if (this.items.length > 0) {
            this.items[0] = last;
            let i = 0;
            while (true) {
                const left = 2 * i + 1;
                const right = 2 * i + 2;
                let smallest = i;
                if (left < this.items.length &&
                    this.items[left].priority < this.items[smallest].priority) {
                    smallest = left;
                }
                if (right < this.items.length &&
                    this.items[right].priority < this.items[smallest].priority) {
                    smallest = right;
                }
                if (smallest === i)
                    break;
                this.swap(i, smallest);
                i = smallest;
            }
        }
        return result;
    }
    isEmpty() {
        return this.items.length === 0;
    }
}
exports.MinHeap = MinHeap;
//# sourceMappingURL=datastructures.js.map