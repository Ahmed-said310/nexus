let posts = [
    {
        username: "Elon Musk",
        description: "SpaceX is making progress every day. The goal is to make life multi-planetary as soon as possible.",
        comments: ["Amazing work!", "Is Mars safe?", "I want a ticket."]
    },
    {
        username: "Lionel Messi",
        description: "Another win for the team. We keep fighting until the end. Champions mentality.",
        comments: ["The GOAT", "Incredible game", "Magical left foot."]
    },
    {
        username: "Gordon Ramsay",
        description: "Your steak is so overcooked it looks like a spare tire. Get out of the kitchen!",
        comments: ["Classic Gordon", "I'm crying", "Poor chef."]
    },
    {
        username: "Warren Buffett",
        description: "If you don't find a way to make money while you sleep, you will work until you die.",
        comments: ["Deep", "Financial wisdom", "Started investing today."]
    },
    {
        username: "Kevin Hart",
        description: "I just walked into a door. I'm too short for this world. Laughing at my own pain right now.",
        comments: ["Lmao", "You are a legend Kevin", "Stay safe man."]
    },
    {
        username: "Bill Gates",
        description: "Polio eradication is within our reach. We must stay committed to global health.",
        comments: ["Great initiative", "Thank you Bill", "Medicine saves lives."]
    },
    {
        username: "Fabrizio Romano",
        description: "Manchester United are in direct talks with a new striker. Agreement is very close.",
        comments: ["Here we go!", "Finally a signing", "Who is it?"]
    },
    {
        username: "Taylor Swift",
        description: "The tour has been magical so far. I love seeing all your faces every single night.",
        comments: ["We love you!", "Best show ever", "Swifties forever."]
    },
    {
        username: "The Rock",
        description: "Leg day at 4 AM. No excuses. Success belongs to the ones who show up and grind.",
        comments: ["Beast mode", "Inspiration", "I'm still in bed."]
    },
    {
        username: "Stephen King",
        description: "Books are a uniquely portable magic. I’ve been reading three stories at once this week.",
        comments: ["My favorite author", "Writing tips please", "Magic indeed."]
    },
    {
        username: "Michael Jordan",
        description: "I've failed over and over and over again in my life. And that is why I succeed.",
        comments: ["The standard", "Jumpman!", "Mindset is everything."]
    },
    {
        username: "James Clear",
        description: "You do not rise to the level of your goals. You fall to the level of your systems.",
        comments: ["Atomic Habits!", "Life changing", "Consistency over intensity."]
    },
    {
        username: "Finance Guru",
        description: "Stop saving what is left after spending, and spend what is left after saving.",
        comments: ["Financial literacy", "Budgeting 101", "Truth."]
    },
    {
        username: "Travel World",
        description: "Switzerland in the winter looks like a literal fairy tale. Highly recommend visiting once.",
        comments: ["My dream trip", "Adding to bucket list", "Beautiful."]
    },
    {
        username: "Code Master",
        description: "I spent 4 hours debugging code only to realize I missed a single semicolon.",
        comments: ["The life of a dev", "Relatable", "Use TypeScript!"]
    },
    {
        username: "Joke Central",
        description: "My wife told me to stop impersonating a flamingo. I had to put my foot down.",
        comments: ["Dad joke level 100", "Looool", "I'm stealing this."]
    },
    {
        username: "History Channel",
        description: "Ancient Romans used to use crushed bones as toothpaste. Imagine the taste.",
        comments: ["Gross!", "Glad I live now", "Interesting fact."]
    },
    {
        username: "Motivation Hub",
        description: "Your only limit is your mind. Wake up with determination, go to bed with satisfaction.",
        comments: ["Let's go!", "I needed this today", "Fire!"]
    }
];

// Generating the rest (82 posts) to reach 100 with random English content
const randomNames = ["Alex Johnson", "Sarah Miller", "John Peterson", "Emily Davis", "Chris Wilson", "Michael Brown", "Jessica Garcia", "David Martinez", "Karen White", "Paul Taylor"];

const randomObservations = [
    "I just realized that I've been holding my breath while focusing on this screen.",
    "Coffee tastes so much better when someone else makes it for you.",
    "The traffic in the city today is absolutely insane. Avoid the main bridge.",
    "Just finished watching the new season of that Netflix show. The ending was terrible.",
    "I'm convinced that my dog understands every single word I say.",
    "Nothing feels better than finally finishing a long project at work.",
    "Why is it so hard to get out of bed on Monday mornings?",
    "I just found $20 in an old jacket. Today is going to be a great day.",
    "Learning a new language is hard but so rewarding in the long run.",
    "I really need a vacation. Somewhere with a beach and no internet.",
    "It's crazy how fast technology is changing our daily lives.",
    "Just tried a new pizza place downtown. 10/10 would recommend.",
    "Reading a physical book is so much better than using a Kindle.",
    "I've decided to start going to the gym every morning. Wish me luck.",
    "The sunset today was actually purple. Nature is incredible.",
    "If you can't be kind, at least be quiet. The world has enough noise.",
    "I just saw a cat wearing a sweater and it made my entire week.",
    "Hard work beats talent when talent doesn't work hard.",
    "Life is too short to worry about what people think of you.",
    "Always remember to stay hydrated. Drink some water right now."
];

for (let i = 0; i < 82; i++) {
    let name = randomNames[Math.floor(Math.random() * randomNames.length)];
    let text = randomObservations[Math.floor(Math.random() * randomObservations.length)];
    
    posts.push({
        username: `${name}`,
        description: text,
        comments: ["I agree.", "That is so true!", "Nice post.", "Love this."]
    });
}

export default posts;