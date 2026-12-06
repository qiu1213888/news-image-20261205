# Sum up 5 December's world news in one image

One image summing up the world's news of Saturday 5 December 2026, in the
style of a newspaper front page: masthead "THE WORLD IN ONE DAY" with the
dateline, a hero illustration of the day's lead story, and six more stories
across regions and fields.

Lead: a truck fire in the Jikeng Tunnel in Fujian, China, kills 26 people,
most of them passengers on a bus trapped behind the truck. Also covered:
gunmen storm the Reko Diq mine in Pakistan (five killed, about 30 hostages);
a US F-16 goes down near the Strait of Hormuz and its pilot is rescued by a
drone boat; Russian strikes hit Kyiv and Kaniv (four killed); the Fort Hood
shooter is executed by firing squad (first US military execution since 1961);
Gambians vote as President Barrow seeks a third term; China's Tianwen-2
collects the first samples from asteroid Kamo'oalewa.

## Run

`main.ts` (Node 22, standard library only) copies `entry.png` to
`/output/entry.png`. No network, no randomness: every run writes the same
bytes. See `BUILD-NOTE.md` in the build directory for sources and the
verification results.
