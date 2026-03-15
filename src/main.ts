import { getTicks } from "game"
import { Flag } from "game/prototypes"
import { getObjectsByPrototype } from "game/utils"

export function loop() {
  if (getTicks() === 1) console.log(getObjectsByPrototype(Flag).length)
}
