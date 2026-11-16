import type { TtColor } from '@teletext/ui'

export interface ChatMessageData {
  /** colour of the avatar block; omit for users without one */
  avatar?: TtColor
  name: string
  color: TtColor
  text: string
  /** time or status shown at the right edge */
  time?: string
}

export const messages: ChatMessageData[] = [
  { avatar: 'green', name: 'Bish', color: 'cyan', text: 'sorry, itt vagyok. Dark?', time: '18:26' },
  { avatar: 'white', name: 'Aisha28', color: 'red', text: 'A hurkát búsulja mindig :D az finom is :fincsi: :D', time: '18:22' },
  { name: 'Erika978', color: 'red', text: 'Kolbászod nem tűnik el?' },
  { avatar: 'white', name: 'Aisha28', color: 'red', text: ':nandi:' },
  { avatar: 'white', name: 'Aisha28', color: 'red', text: 'Jééé, megvan :D', time: '18:21' },
  { avatar: 'magenta', name: 'dimmuni', color: 'cyan', text: 'hahahaa' },
  { avatar: 'white', name: 'Aisha28', color: 'red', text: 'Szűcs Nándi :sasok:' },
  { name: 'Szűcs Nándi', color: 'yellow', text: 'Hentes vagyok, Erika978, nem bűvész, bár a májas eltűnik a pult alól, ha nem figyelek.' },
  { name: 'Erika978', color: 'red', text: 'Nándi!!!! Kelj már fel' },
  { avatar: 'yellow', name: 'infinitedreams', color: 'red', text: 'tudja, hogy nem nyertél :D', time: '18:20' },
  { avatar: 'magenta', name: 'dimmuni', color: 'cyan', text: 'elromlott' },
  { avatar: 'magenta', name: 'dimmuni', color: 'cyan', text: 'Nandi nyertem !' },
  { avatar: 'white', name: 'Aisha28', color: 'red', text: 'Azt mondta fűzi a kolbászt :D' },
  { name: 'Erika978', color: 'red', text: 'Ki eroszakolja+ Bisht?', time: '18:19' },
  { avatar: 'white', name: 'Aisha28', color: 'red', text: 'Nándi ma sokat dolgozott, a pult mögött pihen :D :D', time: 'jav.' },
  { name: '???', color: 'white', text: 'Nándi hol vagy? Lopják a kolbászt', time: '18:18' },
  { name: '???', color: 'white', text: 'Jól esik hogy ezt mondod, de nem igaz :D' },
  { name: '???', color: 'white', text: 'Már nem lehet ezzel spórolni, ez nem a kommunizmus', time: '18:17' },
  { name: '???', color: 'white', text: 'bish meleg' },
  { name: '???', color: 'white', text: 'Aisha,te profi vagy. Ne tagadd', time: '18:16' },
]
