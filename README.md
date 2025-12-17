Title: Musical Constellations 

Overview: 
Musical Constellations is an interactive casual creator that allows users to light up a dark night sky by creating their own constellations. Each time a user clicks on the canvas, a glowing star appears, and if stars are placed close enough together, lines are drawn between them to form constellations. As users add stars, the system also plays the melody of Twinkle Twinkle Little Star, one note per interaction, progressing through the song and looping seamlessly once the melody ends.

This audio and visual feedback keeps users engaged and encourages continued interaction: the more stars they place, the more complete the melody becomes. Visual variety is introduced through stars of randomized sizes and subtle glow effects, while distance-based line connections create complex and aesthetically pleasing patterns. Together, these elements ensure that each constellation feels unique and visually rewarding.

To further support a smooth and enjoyable creative process, the system includes intuitive keyboard shortcuts for undoing and redoing actions, clearing the canvas, and saving the finished constellation as an image. Clear instructions are presented in an introductory overlay that disappears once the user begins creating, allowing the experience to feel both guided and unobtrusive. These design choices help users quickly enter a state of creative flow and produce constellations they are proud to share.

How is the system personally meaningful to me:

I was inspired to create Musical Constellations because I personally love stargazing. Although I only know a handful of constellations—such as Orion, the Big Dipper, the Little Dipper, and what I casually call the “W” constellation—it has always been exciting to spot familiar patterns in the night sky. This project allowed me to recreate those constellations digitally, while also giving me the freedom to invent entirely new ones.

What makes this system especially meaningful to me is that it encourages both learning and imagination. Someone who knows many constellations could attempt to recreate them, while others, like myself, can experiment freely and design new patterns using creativity alone. Stargazing has always felt calming and reflective to me, and I wanted this project to capture that same feeling. One of my favorite memories from this summer was stargazing with friends at Acadia National Park, and this project is my way of bringing that sense of wonder into an interactive experience that others can enjoy as well.

How this system challenged me as a computer scientist:

This project challenged me to prioritize user experience, which pushed me outside my usual problem-solving mindset. Instead of focusing solely on implementing features, I had to think carefully about how users would interact with the system and what would make the experience feel intuitive, enjoyable, and creative.

I began with a simple constellation maker and gradually added features that enhanced engagement. One of the most significant challenges was integrating sound. I decided to play one note from Twinkle Twinkle Little Star each time a star is created, which required learning how to use the p5.sound library, work with oscillators, and determine the correct frequency values for each musical note. I also encountered an issue where the sound stopped playing after several interactions, which led me to learn about browser audio restrictions and the need to explicitly resume the audio context using userStartAudio().

Beyond sound, I implemented user-centric features such as undo and redo functionality, allowing users to correct mistakes without losing their progress. I also synchronized these actions with sound feedback to maintain a consistent audiovisual experience. Another challenge was designing the instructional overlay so that it could be dismissed without interfering with canvas interactions. Solving this required understanding event bubbling and using event.stopPropagation() to manage overlapping click events correctly.