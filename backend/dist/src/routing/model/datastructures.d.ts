interface HeapItem {
    id: string;
    priority: number;
}
export declare class MinHeap {
    private items;
    private swap;
    push(item: HeapItem): void;
    pop(): HeapItem | undefined;
    isEmpty(): boolean;
}
export {};
