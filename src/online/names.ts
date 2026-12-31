/** Player names are put together from these, never typed: nothing rude, and nobody's real name. firestore.rules lets no others in. */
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
  do name = `${one(FIRST)} ${one(LAST)}`; while (name === not);
  return name;
}
