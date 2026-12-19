// ROAD DATA STRUCTURES

import { Coordinate } from "../routing.types";

// DATA STRUCTURE FOR ROUTING

interface HeapItem {
    id: string;
    priority: number;
};

export class MinHeap {
    private items: HeapItem[] = [];

    private swap (i: number, j: number) {
        [this.items[i], this.items[j]] = [this.items[j], this.items[i]];
    }

    public push (item: HeapItem) {
        // push item to last position, then up heap until position is correct.
        this.items.push(item);

        let i = this.items.length - 1;

        // upheap loop
        while (i > 0) {
            const parent = Math.floor((i - 1) / 2);

            if (this.items[parent].priority <= this.items[i].priority)
                break;

            this.swap(parent, i);
            i = parent;
        }
    }

    public pop(): HeapItem | undefined {
        // pop items[0], replace with the last element, then downheap appropriately.
        if (this.items.length === 0) return undefined;

        const result = this.items[0];
        const last = this.items.pop()!;

        if (this.items.length > 0) {
            this.items[0] = last;

            let i = 0
            while(true) {
                const left = 2 * i + 1;
                const right = 2 * i + 2;

                let smallest = i;

                if (
                    left < this.items.length &&
                    this.items[left].priority < this.items[smallest].priority ) {
                    smallest = left;
                }

                if (
                    right < this.items.length &&
                    this.items[right].priority < this.items[smallest].priority ) {
                    smallest = right;
                }

                if (smallest === i) break;

                this.swap(i, smallest);
                i = smallest;
            }
        }

        return result;
    }

    public isEmpty(): boolean {
        return this.items.length === 0;
    }

}