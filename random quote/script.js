const btn = document.getElementById('btn');
const output = document.querySelector('.output');

let quote = [
    "The only way to do great work is to love what you do. – Steve Jobs",
    "In three words I can sum up everything I've learned about life: it goes on. – Robert Frost",
    "Success is not final, failure is not fatal: It is the courage to continue that counts. – Winston Churchill",
    "Be yourself; everyone else is already taken. – Oscar Wilde",
    "The best time to plant a tree was 20 years ago. The second best time is now. – Chinese Proverb",
    "To be yourself in a world that is constantly trying to make you something else is the greatest accomplishment. – Ralph Waldo Emerson",
    "You must be the change you wish to see in the world. – Mahatma Gandhi",
    "It does not matter how slowly you go as long as you do not stop. – Confucius",
    "Success is not the key to happiness. Happiness is the key to success. – Albert Schweitzer",
    "The future belongs to those who believe in the beauty of their dreams. – Eleanor Roosevelt",
    "If you believe in the existence of God, you must admit that there is no proof of God’s existence. Religion is a matter of faith.— Dr. B.R. Ambedkar",
    "I shall not be a slave to the past but shall be a free man who will make his own future.— Dr. B.R. Ambedkar"

];


btn.addEventListener('click',()=>{
    console.log("clicked here")
    let random = Math.floor(Math.random() * quote.length)
    output.textContent = quote[random];
})