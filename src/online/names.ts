/** Names on offer are put together from these. */
export const FIRST = ('Turbo Lucky Mighty Neon Swift Cosmic Jolly Rapid Golden Silver Sunny Brave Clever Happy Electric Magic Royal Super Hyper Mega '
  + 'Bouncy Sparky Rocky Frosty Stormy Dizzy Funky Groovy Jazzy Snappy Zippy Speedy Nimble Bold Bright Calm Cheery Daring Dandy Epic '
  + 'Fearless Flying Friendly Galactic Gentle Giant Glowing Grand Heroic Icy Jumbo Keen Lively Loyal Lunar Merry Noble Polar Proud Quick '
  + 'Quiet Solar Steady Witty').split(' ');
export const LAST = ('Falcon Comet Otter Rocket Panther Yeti Shark Moose Gecko Tiger Panda Koala Dolphin Eagle Wolf Fox Bear Lion Lynx Puma '
  + 'Badger Bison Camel Cobra Condor Coyote Dragon Hawk Heron Hippo Husky Jaguar Kiwi Lemur Llama Lobster Mammoth Meteor Narwhal Ninja '
  + 'Octopus Orca Ostrich Owl Parrot Pelican Penguin Phoenix Pilot Pirate Puffin Raccoon Raven Rhino Robot Salmon Sloth Sparrow Squid '
  + 'Toucan Turtle Viking Walrus Wizard').split(' ');

export function newName(not = '', random: () => number = Math.random): string {
  const one = (list: string[]) => list[Math.floor(random() * list.length)];
  let name: string;
  do name = `${one(FIRST)} ${one(LAST)}`; while (name === not || name.length > LONGEST);
  return name;
}

/** What a player may write: letters of any language, digits and a few signs. firestore.rules has the same limits. */
export const LONGEST = 16;
const FITS = /^[\p{L}\p{N}][\p{L}\p{N} ._'-]{0,14}[\p{L}\p{N}.]$/u;
/** Words that are never part of a decent name. In firestore.rules too, so keep them the same. */
export const RUDE = 'fuck fuk shit cunt nigg fagg bitch whore slut penis vagina pussy porn hitler nazi asshole wank rapist kike tranny fitta knull'.split(' ');

export const tidy = (name: string): string => name.normalize('NFC').replace(/[\u2018\u2019]/g, "'").replace(/\s+/g, ' ').trim();
/** What is wrong with a tidied name, or nothing. */
export function nameTrouble(name: string): string {
  if ([...name].length < 2) return 'Use at least 2 letters.';
  if ([...name].length > LONGEST) return `Use at most ${LONGEST} letters.`;
  if (!FITS.test(name)) return 'Use only letters and numbers.';
  // Also when dressed up, as in sh1t or f.u.c.k.
  const bare = name.toLowerCase().replace(/[013457$@]/g, (c) => ({ 0: 'o', 1: 'i', 3: 'e', 4: 'a', 5: 's', 7: 't' })[c] ?? c).replace(/[^\p{L}]/gu, '');
  return RUDE.some((w) => bare.includes(w)) ? 'Please choose another name.' : '';
}
