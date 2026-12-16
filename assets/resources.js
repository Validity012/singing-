// Stage numbers start at zero. Omit the price for free items.
const resources = [
  [
    "04",
    "Piano",
    "Musicca",
    "Play one key, let it fade and sing it back. Use two keys together for your first harmony.",
    "https://www.musicca.com/piano"
  ],
  [
    "03",
    "Pitch on a Pedestal",
    "New York Vocal Coaching",
    "Voice teacher Justin Stoney explains common pitch problems in this episode. Try a phrase before and after.",
    "https://voicelessonstotheworld.com/episodes/ep-34-pitch-on-a-pedestal-voice-lessons-to-the-world"
  ],
  [
    "123",
    "SingWise lessons",
    "Video library",
    "Teacher Karyn O’Connor groups specific exercises by technique. Look for Frontal Buzz for resonance or the lyric memorization lesson for song work.",
    "https://www.singwise.com/videos"
  ],
  [
    "04",
    "A steady drone",
    "Szynalski",
    "Use the continuous tone as a quiet anchor. Start with low volume, match it, then hold your own note against it.",
    "https://www.szynalski.com/tone-generator/"
  ],
  [
    "0",
    "Online tuner",
    "Musicca",
    "Check an easy sustained note with your mic. Turn away and repeat by ear.",
    "https://www.musicca.com/tuner"
  ],
  [
    "02",
    "Pitch detector",
    "Online Mic Test",
    "Allow microphone access to watch a slow slide settle onto a note. Try again without looking.",
    "https://www.onlinemictest.com/tuners/pitch-detector/"
  ],
  [
    "023",
    "New York Vocal Coaching",
    "YouTube channel",
    "Founder and voice teacher Justin Stoney demonstrates vocal adjustments. Browse quick tips for one issue in your song.",
    "https://www.youtube.com/channel/UCcxo5COqhVc84JYS_bRdLyg"
  ],
  [
    "123",
    "SingWise",
    "YouTube channel",
    "Singing teacher and author Karyn O’Connor breaks down breath and vowel coordination in stepwise demonstrations.",
    "https://www.youtube.com/channel/UCWod0n2tH0ukS_KRNnk8XHA"
  ],
  [
    "0",
    "How to Not Sing Flat",
    "New York Vocal Coaching",
    "In Quick Singing Tips 9, teacher Justin Stoney tackles notes that land low. Apply the idea to one chorus entrance.",
    "https://www.youtube.com/watch?v=FeAw0sb3ZzE"
  ],
  [
    "1",
    "Live Q & Eh?",
    "SingWise",
    "Jump to 11:50 for singing teacher Karyn O’Connor’s discussion of breathing exercises, including Farinelli.",
    "https://www.youtube.com/watch?v=1otrbEJ2nyc"
  ],
  [
    "01234",
    "Taking Care of Your Voice",
    "NIDCD",
    "The US national voice and hearing institute explains when to rest and how to recognize signs of trouble.",
    "https://www.nidcd.nih.gov/health/taking-care-your-voice"
  ],
  [
    "01234",
    "Voice Technique 101",
    "Berklee Online",
    "A structured college course with instructor feedback. Consider it if you want weekly assignments and help applying technique to songs. Lesson seven covers harmony.",
    "https://online.berklee.edu/courses/voice-technique-101",
    "Paid"
  ]
]
const stageFilter=document.querySelector('#stage'), cost=document.querySelector('#cost')
function filter(){
 const rows=resources.filter(([ids,,,,,price='Free'])=>ids.includes(stageFilter.value)&&(!cost.value||price===cost.value))
 document.querySelector('#count').textContent=rows.length?rows.length+' resources':'Try a different stage or price.'
 document.querySelector('#shelf').innerHTML=rows.map(([ids,title,source,why,url,price='Free'])=>
 '<article><span class="tag">'+price+' · '+source+'</span><h2 style="font-size:30px">'+title+'</h2><p>'+why+'</p>'+
 (url.includes('/watch?')?'<p class="error">Video link unconfirmed</p>':'')+'<a href="'+url+'">Open '+title+' ↗</a></article>').join('')
}
function preset(){stageFilter.value=/^#step[0-4]$/.test(location.hash)?location.hash.at(-1):'';filter()}
addEventListener('hashchange',preset)
stageFilter.onchange=cost.onchange=filter
preset()