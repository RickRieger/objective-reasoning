# Objective Reasoning

[![Tests](https://github.com/RickRieger/objective-reasoning/actions/workflows/tests.yml/badge.svg)](https://github.com/RickRieger/objective-reasoning/actions/workflows/tests.yml)

**No live site.** This exercise is five functions checked by Jest tests, not a web page. The badge above shows the latest test run on GitHub Actions; click it to see the results.

I did this exercise at the **Code Immersives** bootcamp in New York City in **March 2021**. It was forked from the instructor's repo. My code is at the top of [`main.js`](main.js), above the "Do not modify code below this line" box. The instructor's original instructions are kept unchanged under [Original assignment](#original-assignment-from-the-instructor) below.

## What it practices

Each function works with objects in a different way:

| Function | Object skill | My solution in one line |
| --- | --- | --- |
| `isAdmin` | read one property | `return user.userRole === 'ADMIN';` |
| `getEmail` | read and combine properties | `` `${first}.${last}@codeimmersives.com` `` (lowercased) |
| `getPlaylistLength` | a property that holds an array | `return playlist.songs.length;` |
| `getHardestHomework` | loop over an array of objects, keep the "best so far" | track the homework with the lowest `averageScore` |
| `createPhonebook` | **build** an object with keys you only know at run time | `phonebook[names[i]] = numbers[i];` |

`createPhonebook` is the big idea. With dot notation (`phonebook.name`) the key is literally `"name"`. With **bracket notation** (`phonebook[names[i]]`) the key is whatever string is in the variable, so the loop can create a property for each name.

## Run the tests

```bash
npm ci
npm run test:ci   # runs once and exits (expected: Tests: 8 passed, 8 total)
npm test          # watch mode: re-runs on every save, press q to quit
```

## How it's checked

- [`main.test.js`](main.test.js) is the instructor's original test file, unchanged (6 tests).
- [`cleanup.test.js`](cleanup.test.js) has 2 tests I added in 2026 for `getHardestHomework`: a tie, and a single homework.
- **GitHub Actions** ([`.github/workflows/tests.yml`](.github/workflows/tests.yml)) runs both on Node 20 on every push and pull request. The badge at the top shows the result.

## Cleanup log

### 2026-11-30

My commits tell the story of `getHardestHomework`. The version in "almost" (March 11) stopped looping at the first score that wasn't lower, and it crashed on an empty list. The empty-list test was the one that failed. By "updated solutions" (March 15) I'd added the empty check and let the loop run through every homework. All the instructor's tests passed.

**1. `getHardestHomework` picked the last homework on a tie**

*Why:* the loop used `<=`, so when two homeworks shared the lowest score, the later one replaced the earlier. With scores `5, 9, 5` it returned the third homework, not the first. It's most natural for the first one listed to stay the answer, and the result shouldn't change just because of what comes later in the list. Now it starts with the first homework as "hardest so far" and switches only on a **strictly** lower score. I also changed the empty check from "is the first item undefined?" to `homeworks.length === 0`, which says what it means.

Before:

```js
if (arrayOfHomeworkAssignments[0] === undefined){
    return ''
}
let nameOfAssignment = ''
let minScore = arrayOfHomeworkAssignments[0].averageScore
for (const assignment of arrayOfHomeworkAssignments){
  if(assignment.averageScore <= minScore){
    nameOfAssignment = assignment.name
    minScore = assignment.averageScore
  }
}
return nameOfAssignment
```

After:

```js
if (homeworks.length === 0) {
  return '';
}
let hardest = homeworks[0];
for (const homework of homeworks) {
  if (homework.averageScore < hardest.averageScore) {
    hardest = homework;
  }
}
return hardest.name;
```

Keeping the whole `hardest` object, rather than its name and score in two separate variables, means the two can never get out of sync.

**2. Simplified the other functions and removed drafts**

*Why:* to make the code easier to read without changing what it does. I compared the old and new versions on 21 calls and they matched. The instructor's footer is unchanged.

- Removed `sandbox.js` and `sandbox 2.js`, which held commented-out practice code. Nothing used them.
- `isAdmin` returns the comparison directly:

  ```js
  // before
  if (object.userRole === 'ADMIN'){
       return true
   }
   else{
       return false
  }
  // after
  return user.userRole === 'ADMIN';
  ```

- `getPlaylistLength` started a counter at 0 and added the length to it once. It now just returns the length:

  ```js
  // before
  let playListLength = 0
  playListLength += playList.songs.length
  return playListLength
  // after
  return playlist.songs.length;
  ```

- `getEmail` is one template literal instead of four `+=` steps.
- Clearer parameter names (`user`, `playlist`, `homeworks`, `names`/`numbers` instead of `object`, `keys`/`values`), consistent indentation and semicolons.

**3. Made `npm test` work, updated Jest, added GitHub Actions**

*Why:* the `test` script in `package.json` was npm's placeholder, which just prints "Error: no test specified". Jest 26 was listed as a regular dependency, and `npm audit` on the old lock file reports **51 known vulnerabilities (6 critical)** in its sub-dependencies. Jest 29 brings that to **0**. The `repository` link now points at this fork instead of the instructor's.

Before:

```json
"scripts": { "test": "echo \"Error: no test specified\" && exit 1" },
"dependencies": { "jest": "^26.6.3" }
```

After:

```json
"scripts": { "test": "jest --watchAll", "test:ci": "jest --ci" },
"devDependencies": { "jest": "29.7.0" }
```

**4. This README**

*Why:* to explain the object skills, the fixes, and how to run the tests. The instructor's text below is unchanged.

---

## Original assignment (from the instructor)

# `objective-reasoning`

> Working with objects! We'll write some functions that show us the power and flexibility of objects. As usual start of by:
* Fork this repo
* Clone it to your computer
* run `npm install`
* run `jest` or `jest --watch-all` to run the tests

## 1. `isAdmin`

Write a function, `isAdmin` that takes in a user object and returns true if the user is an admin,
as indicated by their `userRole` key. All admins' `userRole` attributes are equal to `'ADMIN'`.

A user object will look like this:
```
{
    firstName: String,
    lastname: String,
    userRole: String
}
```

**Examples**
```
isAdmin({
    firstName: 'Eileen',
    lastName: 'Smith',
    userRole: 'REGULAR_USER'
})
=> false

isAdmin({
    firstName: 'Ian',
    lastName: 'Rogers', 
    userRole: 'USER_MANAGER'
})
=> false

isAdmin({
    firstName: 'Jeff',
    lastName: 'Wilson', 
    userRole: 'ADMIN'
})
=> true
```

## 2. `getEmail`

Write a function, `getEmail`, that given a user object, return the users' Code Immersives email. We'll assume that
a Code Immersives email is always in `firstName.lastName@codeimmersives.com` form.

**Examples**
```
getEmail({
    firstName: 'Brian'
    lastName: 'Carela'
})
=> 'brian.carela@codeimmersives.com'

getEmail({
    firstName: 'Anthony',
    lastName: 'DeRosa'
})
=> 'anthony.derosa@codeimmersives.com'
```

## 3. `getPlaylistLength`

Write a function, `getPlaylistLength` that takes in a playlist and returns the number of songs in the playlist

A playlist object will look like this:
```
{
    name: 'my jams',
    songs: ['Vienna', 'Hey Ya!']
}
```

**Examples**
```
getPlaylistLength({
    name: 'hits',
    songs: ['The Distance', 'Ruby Tuesday', 'Old Town Road (remix)']
})
=> 3

getPlaylistLength({
    name: 'empty playlist',
    songs: []
})
=> 0
```

## 4. `getHardestHomework`

Write a function, `getHardestHomework` that takes in an array of homework objects and returns the name of 
the hardest homework assignment. The hardest homework will be the one that has the lowest average score. If the array contains no homeworks, return an empty string.

**Examples**

```
getHardestHomework([])
=> ''

getHardestHomework([
    { name: 'homework 1', averageScore: 99 },
    { name: 'homework 2', averageScore: 1 }
])
=> 'homework 2'

getHardestHomework([
    { name: 'hip-hip-array', averageScore: 12 },
    { name: 'wait-i-object', averageScore: 200 },
    { name: 'objective-reasoning', averageScore: 25 }
])
=> 'hip-hip-array'
```

## 5. `createPhonebook`

Write a function, `createPhonebook`, that creates a phonebook object from an array of names
and phone numbers.

**Examples**
```
createPhonebook(['Jimothy', 'Maria', 'Karl'], ['123-456-7890', '000-000-0000', '999-888-7766'])
=> {
    'Jimothy': '123-456-7890',
    'Maria': '000-000-0000',
    'Karl': '999-888-7766'
}

createPhonebook(['Melissa', 'Andre'], ['206-111-2233', '321-123-2424'])
=> {
    'Melissa': '206-111-2233',
    'Andre': '321-123-2424'
}

createPhonebook([], []);
=> {}
```

