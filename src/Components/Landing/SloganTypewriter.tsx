"use client";
import { Typewriter } from "react-simple-typewriter";

// The only interactive part of the hero, so only this ships as client JavaScript.
export default function SloganTypewriter() {
  return (
    <Typewriter
      words={[
        'the Diversity of Indian Cuisine."',
        'Tradition, one Bite at a Time."',
      ]}
      loop={true}
      cursor
      cursorStyle="|"
      cursorColor="darkorange"
      typeSpeed={100}
      deleteSpeed={50}
      delaySpeed={2000}
    />
  );
}
