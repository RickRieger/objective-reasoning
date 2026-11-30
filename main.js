// ┌─────────────────┐
// │ Your code here! │	
// └─────────────────┘

// The comparison is already true or false, so return it directly.
function isAdmin(user) {
  return user.userRole === 'ADMIN';
}

function getEmail(user) {
  return `${user.firstName.toLowerCase()}.${user.lastName.toLowerCase()}@codeimmersives.com`;
}

// The songs are an array, so its length is the number of songs.
function getPlaylistLength(playlist) {
  return playlist.songs.length;
}

function getHardestHomework(homeworks) {
  if (homeworks.length === 0) {
    return '';
  }
  // start with the first homework as the hardest so far
  let hardest = homeworks[0];
  for (const homework of homeworks) {
    // strictly lower: on a tie, the first one listed stays the answer
    if (homework.averageScore < hardest.averageScore) {
      hardest = homework;
    }
  }
  return hardest.name;
}

// names[i] goes with numbers[i]; bracket notation uses each name as a key.
const createPhonebook = (names, numbers) => {
  const phonebook = {};
  for (let i = 0; i < names.length; i++) {
    phonebook[names[i]] = numbers[i];
  }
  return phonebook;
};


// ┌─────────────────────────────────────┐
// │ Do not modify code below this line. │
// └─────────────────────────────────────┘

if (typeof isAdmin === 'undefined') {
    isAdmin = undefined;
}
if (typeof getEmail === 'undefined') {
    getEmail = undefined;
}
if (typeof getPlaylistLength === 'undefined') {
    getPlaylistLength = undefined;
}
if (typeof getHardestHomework === 'undefined') {
    getHardestHomework = undefined;
}
if (typeof createPhonebook === 'undefined') {
    createPhonebook = undefined;
}

module.exports = {
    isAdmin,
    getEmail,
    getPlaylistLength,
    getHardestHomework,
    createPhonebook
};