
function findOldestPerson(people) {
    let oldestName = '';
    let oldestAge = -1;
    
    for (let name in people) {
        if (people[name] > oldestAge) {
            oldestAge = people[name];
            oldestName = name;
        }
    }
    
    return oldestName;
}


const ages = {
    'Анна': 25,
    'Иван': 30,
    'Мария': 28,
    'Петр': 35,
    'Елена': 22
};

const oldest = findOldestPerson(ages);
console.log(oldest); 