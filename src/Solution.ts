function formatValue(value: string | number | boolean): string | number | boolean {
    if (typeof value === "string") {
        return value.toUpperCase()
    }
    else if (typeof value === "number") {
        return value * 10;
    }
    return !value
}







function getLength(value: string | any[]): number {
    if (typeof value === "string") {
        return value.length
    }
    else if (Array.isArray(value)) {
        return value.length;
    }
}






class Person {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    getDetails(): string {
        return `'Name: ${this.name}, Age: ${this.age}'`;
    }
}






interface ratedItem {
    title: string;
    rating: number;
}

function filterByRating(items: ratedItem[]): ratedItem[] {
    return items.filter(item => item.rating >= 4);
}


interface User {
    id: number;
    name: string
    email: string;
    isActive: boolean;
}

function filterActiveUsers(users: User[]) {
    return users.filter(users => users.isActive === true)
}






interface Book {
    title: string;
    author: string;
    publishedYear: number;
    isAvailable: boolean;
}

function printBookDetails(book: Book): void {
    const availability = book.isAvailable ? "Yes" : "No";
    console.log(
        `Title: ${book.title}, Author: ${book.author}, Published: ${book.publishedYear}, Available: ${availability}`
    );
}



function getUniqueValues(arr1: any[], arr2: any[]): any[] {
    const temp: any[] = [];
    let x = 0;


    for (let i = 0; i < arr1.length; i++) temp[x++] = arr1[i];
    for (let i = 0; i < arr2.length; i++) temp[x++] = arr2[i];

    const result: any[] = [];
    let resultLen = 0;

    for (let i = 0; i < x; i++) {
        let exists = false;
        for (let j = 0; j < resultLen; j++) {
            if (result[j] === temp[i]) {
                exists = true;
                break;
            }
        }
        if (!exists) {
            result[resultLen++] = temp[i];
        }
    }

    const finalResult: any[] = [];
    for (let i = 0; i < resultLen; i++) {
        finalResult[i] = result[i];
    }
    return finalResult;
}





interface Item {
    name: string;
    price: number;
    quantity: number;
    discount?: number;
}

function calculateTotalPrice(products: Item[]): number {
    if (products.length === 0) return 0;

    return products.reduce((total, product) => {
        let productTotal = product.price * product.quantity;

        if (product.discount) {
            productTotal = productTotal * (1 - product.discount / 100);
        }

        return total + productTotal;
    }, 0);
}

