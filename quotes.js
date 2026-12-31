// Christmas movie quotes, quotes.js, v3.25 (last changed in v3.25)
//
// There are two lists. "movieQuotes" is for Name the movie. "movieLines", further down, is for Name the quote.
//
// Edit, add or remove quotes here. Each quote sits under the movie it comes from:
//   "The quote",
// Name the movie shows a quote and four movies. Name the quote shows a movie and four quotes. The wrong answers are
// picked at random from the other movies. In Name the quote, they can come from either list.
// If a quote is also close to a line in another movie, name that movie after it, so it's never offered as a wrong answer:
//   ["The quote", "The other movie"],
// If a quote contains a double quote, write it as \"
// Keep at least four movies and 30 quotes in each list, so the longest game still fits.
//
// Anyone can read this file on the web, answers included.
window.movieQuotes = {
  "Christmas Vacation": [
    "We're gonna have the hap-hap-happiest Christmas!",
    "If that thing had nine lives, she just spent 'em all.",
    "It's not big, it's just full.",
    "The little lights are not twinkling.",
    "I don't know what to say, except it's Christmas and we're all in misery.",
    "Where do you think you're going? Nobody's leaving. Nobody's walking out on this fun, old-fashioned family Christmas.",
    "It was an ugly tree anyway.",
    "It's a one-year membership to the Jelly of the Month Club.",
    "This is a full-blown, four-alarm holiday emergency here.",
    "I'm sorry. This is our family's first kidnapping.",
    "If I woke up tomorrow with my head sewn to the carpet, I wouldn't be more surprised than I am right now.",
    "Dad, you taught me everything I know about exterior illumination.",
  ],
  "Home Alone": [
    ["Keep the change, ya filthy animal.", "Home Alone 2"],
    "Buzz, your girlfriend. Woof!",
    "You're what the French call 'les incompétents.'",
    "I made my family disappear.",
    "A lovely cheese pizza, just for me.",
    "This is my house. I have to defend it.",
    "You guys give up? Or are you thirsty for more?",
    "Bless this highly nutritious microwavable macaroni and cheese dinner and the people who sold it on sale. Amen.",
    "Guys, I'm eating junk and watching rubbish! You better come out and stop me!",
    "You can be too old for a lot of things, but you're never too old to be afraid.",
    "Instead of presents this year, I just want my family back.",
    "Only a wimp would be hiding under a bed. And I can't be a wimp. I'm the man of the house.",
  ],
  "Home Alone 2": [
    ["Merry Christmas, ya filthy animal. And a happy New Year!", "Home Alone"],
    "I'm 10 years old. TV is my life.",
    "Two? Make it three. I'm not driving.",
    "You can mess with a lot of things, but you can't mess with kids on Christmas.",
    "Don't you know a kid always wins against two idiots?",
    "What kind of idiots do you have working here?",
    "It's a nice night for a neck injury.",
    "Down the hall and to the left.",
    "My grandfather says if my head wasn't screwed on, I'd leave it on the school bus.",
  ],
  "How the Grinch Stole Christmas": [
    // The live-action movie from 2000, with Jim Carrey.
    "One man's toxic sludge is another man's potpourri.",
    "Am I just eating because I'm bored?",
    "It's because I'm green, isn't it?",
    "Be it ever so heinous, there's no place like home.",
    "Bleeding hearts of the world, unite!",
    "What's that stench? It's fantastic!",
    "The impudence! The audacity! The unmitigated gall!",
    "No one should be alone on Christmas.",
    "Oh, the Who-manity!",
    "Maybe you need a time-out.",
  ],
  "Elf": [
    "The best way to spread Christmas cheer is singing loud for all to hear.",
    "We elves try to stick to the four main food groups: candy, candy canes, candy corns and syrup.",
    "I just like to smile! Smiling's my favorite!",
    "You sit on a throne of lies.",
    "I am a cotton-headed ninny muggins!",
    "Does somebody need a hug?",
    "I'm sorry I ruined your lives and crammed 11 cookies into the VCR.",
    "Son of a nutcracker!",
    "Bye, Buddy! Hope you find your dad!",
    "Not now, Arctic Puffin!",
    "Good news! I saw a dog today!",
    "There's room for everyone on the Nice List!",
  ],
  "The Santa Clause": [
    "Seeing isn't believing. Believing is seeing.",
    "We're your worst nightmare. Elves with attitude.",
    "Can we take a direct flight back to reality, or do we have to change planes in Denver?",
    "You put on the suit, you're the big guy.",
    "If something should happen to me, put on my suit. The reindeer will know what to do.",
    "Here we are. Denny's. Always open.",
    "It felt like America's Most Wanted.",
    "Well, I hope you're happy, Comet.",
    "I think that I'm going to go into the family business.",
  ],
  "The Polar Express": [
    "One thing about trains: it doesn't matter where they're going. What matters is deciding to get on.",
    "Seeing is believing, but sometimes the most real things in the world are the things we can't see.",
    "Though I've grown old, the bell still rings for me, as it does for all who truly believe.",
    "The first gift of Christmas!",
    "There's no greater gift than friendship.",
    "Sounds to me like this is your crucial year. If I were you, I would think about climbing onboard.",
    "Christmas just doesn't work out for me. It never has.",
    "That is a public-address microphone. It is not a toy.",
  ],
  "It's a Wonderful Life": [
    "Every time a bell rings, an angel gets his wings.",
    "No man is a failure who has friends.",
    "To my big brother George, the richest man in town!",
    "You want the moon? Just say the word and I'll throw a lasso around it and pull it down.",
    "Why don't you kiss her instead of talking her to death?",
    "Youth is wasted on the wrong people!",
    "Merry Christmas, you wonderful old Building and Loan!",
    "I'm shakin' the dust of this crummy little town off my feet and I'm gonna see the world.",
    "I am an old man, and most people hate me. But I don't like them either, so that makes it all even.",
  ],
  "A Christmas Story": [
    "You'll shoot your eye out, kid!",
    "Fra-gee-lay. It must be Italian!",
    "I triple dog dare you!",
    "I can't put my arms down!",
    "Be sure to drink your Ovaltine.",
  ],
  "The Muppet Christmas Carol": [
    "Mother always taught me: never eat singing food.",
    "There are two things in this life I hate: heights, and jumping from them.",
    "Life is made up of meetings and partings.",
  ],
  "Miracle on 34th Street": [
    "Faith is believing in things when common sense tells you not to.",
    "Since the United States Government declares this man to be Santa Claus, this court will not dispute it.",
  ],
  "Jingle All the Way": [
    "Put that cookie down. Now!",
    "It's Turbo time!",
  ],
  "The Nightmare Before Christmas": [
    "I'm only an elected official here. I can't make decisions by myself.",
    "Eureka! This year, Christmas will be ours!",
  ],
  "Rudolph the Red-Nosed Reindeer": [
    "Bumbles bounce!",
    "Whoever heard of a skinny Santa? Eat. Eat.",
  ],
  "A Charlie Brown Christmas": [
    "I never eat December snowflakes. I always wait until January.",
    "All I want is what I have coming to me. All I want is my fair share.",
  ],
  "Die Hard": [
    "Now I have a machine gun. Ho ho ho.",
  ],
};

// Name the quote: the right answers. None of these are in the list above.
window.movieLines = {
  "Christmas Vacation": [
    "You couldn't hear a dump truck driving through a nitroglycerin plant.",
    "Welcome to our home, what's left of it.",
    "Oh dear, did I break wind?",
    "He's got a lip fungus they ain't identified yet.",
    "My cousin-in-law, whose heart is bigger than his brain.",
    "It's a beaut, Clark! It's a beaut!",
    "You want to hurry this up, Clark? I'm freezing my baguettes off.",
  ],
  "Home Alone": [
    ["Fuller, go easy on the Pepsi.", "Home Alone 2"],
    ["All the great ones leave their mark. We're the Wet Bandits!", "Home Alone 2"],
    "I got you milk, eggs and fabric softener.",
    "Did I burn down the joint? I don't think so.",
    "When I grow up and get married, I'm living alone.",
    ["Kevin, you are such a disease.", "Home Alone 2"],
    "Mom, does Santa Claus have to go through customs?",
  ],
  "Home Alone 2": [
    "Don't make promises you can't keep.",
    "You can't be too careful when it involves underwear.",
    "If you need somebody to trust, it can be me. I won't forget to remember you.",
    "Who would want to soak a rope in kerosene?",
    ["You guys give up? Have you had enough pain?", "Home Alone"],
    ["Yikes! I did it again!", "Home Alone"],
  ],
  "How the Grinch Stole Christmas": [
    "I'm not ready. It's too much, too soon!",
    "Denial is to be expected in the face of pure evil.",
    "We did our worst, and that's all that matters.",
    "I believe I'm here to accept an award of some kind.",
    "He had hair. Not pleasant. He shed. Not right.",
    "Vengeance! I mean... presents... I suppose.",
    "Cut, print, check the gate, moving on.",
  ],
  "Elf": [
    "Francisco! That's fun to say! Francisco.",
    "Have you seen these toilets? They're ginormous!",
    "I'm in love, I'm in love, and I don't care who knows it!",
    "What about Santa's cookies? I suppose parents eat those, too?",
    "Watch out, the yellow ones don't stop!",
    "You stink! You smell like beef and cheese.",
    "I painted a picture of a butterfly!",
    "What's more vulnerable than a peach?",
  ],
  "The Santa Clause": [
    "What's all this boo-hooin' going on here?",
    "How come you don't have a beard?",
    "Well, Neil's head comes to a point.",
    "Then I guess the break is over! Back to work.",
    "How do reindeer fly? They don't have any wings.",
    "We're getting the Disney Channel now. Merry Christmas.",
    "I'm just about this close to taking all those presents back up the chimney.",
  ],
  "The Polar Express": [
    "Take a break, kid! How 'bout a nice, good hot cup of Joe?",
    "We made it! With five minutes to spare! We made it!",
    "Better fix that hole in your pocket.",
    "On Christmas Eve, many years ago, I lay quietly in my bed.",
    "Of course we're taking the pneumatic. It's the only way to get to the square on time.",
    "Wow, look at all those presents! I want all of 'em!",
  ],
  "It's a Wonderful Life": [
    "Strange, isn't it? Each man's life touches so many other lives.",
    "No, we don't use money in heaven.",
    "Well, you look about the kind of angel I'd get.",
    "Attaboy, Clarence!",
    "Happy New Year to you, in jail!",
    "Bread... that this house may never know hunger.",
    "Why, she lights up like a firefly whenever you are around.",
    "Well, in my book he died a much richer man than you'll ever be!",
  ],
  "A Christmas Story": [
    "They looked at me as if I had lobsters crawling out of my ears.",
    "Over the years I got to be quite a connoisseur of soap.",
    "He looks like a deranged Easter Bunny.",
    "Wow! Whoopee! A zeppelin!",
  ],
  "The Muppet Christmas Carol": [
    "No, I'm a large absent-minded spirit!",
    "It's all right. This is culture!",
    "How would the bookkeepers like to be suddenly unemployed?",
  ],
  "Miracle on 34th Street": [
    "Not only is there such a person, but here I am to prove it.",
    "Your Honor, every one of these letters is addressed to Santa Claus.",
  ],
  "Jingle All the Way": [
    "I'm gonna deck your halls, bub.",
    "I work for the post office, so you know I'm not stable!",
  ],
  "The Nightmare Before Christmas": [
    "I'm afraid I've made a terrible mess of your holiday.",
  ],
  "Rudolph the Red-Nosed Reindeer": [
    "Even among misfits you're a misfit.",
  ],
  "A Charlie Brown Christmas": [
    "My own dog, gone commercial. I can't stand it!",
  ],
};
