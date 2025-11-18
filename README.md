# প্রশ্নঃ১ঃ TypeScript-এ interface এবং type এর পার্থক্য

<h2>Extensibility (বিস্তরণযোগ্যতা)</h2>
interface একাধিকবার ডিক্লেয়ার করা যায় এবং তারা একে অপরের সাথে মার্জ হয়। একই নামের আরেকটি interface লিখলে তারা একত্রে মিশে যায়।

type একবার ডিফাইন করা হলে তা পরে মার্জ করা যায় না। নতুন কিছু যোগ করতে চাইলে নতুন টাইপ তৈরি করতে হয় অথবা intersection (&) ব্যবহার করতে হয়।

<h2>Complex type description (জটিল টাইপ বর্ণনা)</h2>
type দিয়ে union, intersection, mapped types সহ বিভিন্ন জটিল টাইপ তৈরি করা যায়।

interface সাধারণত অবজেক্ট স্ট্রাকচারের জন্য ব্যবহৃত হয় এবং কিছু সীমিত ক্ষেত্রে index signature ব্যবহার করা যায়।

<h2>Readability and clarity (পঠনযোগ্যতা ও অর্থপূর্ণতা)</h2>
interface অবজেক্ট কাঠামো বোঝাতে ব্যবহৃত হওয়ায় কোড পড়তে ও বুঝতে সুবিধা হয়, বিশেষ করে বড় প্রজেক্টে।

type বেশি ফ্লেক্সিবল, যেকোনো টাইপ (primitive, union, tuple) প্রতিনিধিত্ব করতে পারে, তবে অনেক ক্ষেত্রে জটিল হয়ে যেতে পারে।

<h2>Classes and implements</h2>
একটি ক্লাস সহজে interface কে implements করতে পারে। interface পরিবর্তন হলে সেই পরিবর্তন ক্লাসেও প্রতিফলিত হয়।

type সাধারণত ক্লাসে implements হিসেবে ব্যবহৃত হয় না বা খুব সীমিতভাবে হয়।

```ts
// interface ব্যবহার করে
interface Person {
  name: string;
  age: number;
}

interface Person {
  gender: "male" | "female";
}
// এখন Person-এ name, age, gender সব থাকবে

// type alias

type Animal = {
  species: string;
  age: number;
};

type Pet = Animal & {
  owner: string;
};
```

---

# প্রশ্নঃ২ঃ TypeScript-এ keyof এর ব্যবহার

`keyof` হলো TypeScript-এর একটি শক্তিশালী অপারেটর যা কোনো অবজেক্ট টাইপের সব প্রপার্টির নামকে একটি ইউনিয়ন টাইপে রূপান্তর করে। এর সাহায্যে তুমি অবজেক্টের key-গুলোকে টাইপ-সেফ উপায়ে ব্যবহার করতে পারো।

<h2>keyof কী করে?</h2>
এটি একটি অবজেক্ট টাইপের সমস্ত key নিয়ে একটি ইউনিয়ন টাইপ তৈরি করে।

উদাহরণ:

```ts
type User = {
  id: number;
  name: string;
  email: string;
};

// keyof User → "id" | "name" | "email"
type UserKeys = keyof User;
```

<h2>কেন ব্যবহার করা হয়?</h2>
- টাইপ-সেফ প্রপার্টি অ্যাক্সেস নিশ্চিত করতে।
- জেনেরিক ফাংশন বা পুনরায় ব্যবহারযোগ্য utility তৈরি করতে।

<h2>উদাহরণ</h2>

```ts
type User = {
  id: number;
  name: string;
  email: string;
};

function getProperty<T, K extends keyof T>(obj: T, key: K) {
  return obj[key];
}

const user: User = {
  id: 1,
  name: "Alice",
  email: "alice@example.com"
};

// সঠিক ব্যবহার
const userName = getProperty(user, "name");

// ভুল: "password" User-এর key না হওয়ায় এটি টাইপ-এ এরর দেবে
// const invalid = getProperty(user, "password");
```

এইভাবে `keyof` TypeScript-এ টাইপ সেফটি বাড়ায় এবং আরও নির্ভরযোগ্য কোড লিখতে সাহায্য করে।
