type ItemID = number | string;

type ItemCategory = "electronics" | "books" | "personal";

enum ItemStatus {
    Lost, Found, Returned
};

let x = "hello";


interface LostItem {
    id: number;
    name: string;
    category: ItemCategory;
    status: ItemStatus;
    description?: string;
    readonly reportedAt: number;
}

let item1: LostItem = {
    id: 1,
    name: "hello",
    category: "electronics",
    status: ItemStatus.Lost,
    description: "laptop",
    reportedAt: Date.now()
};


let item2: LostItem = {
    id: 2,
    name: "hello2",
    category: "electronics",
    status: ItemStatus.Lost,
    description: "laptop2",
    reportedAt: Date.now()
};