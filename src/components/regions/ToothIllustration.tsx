const outlines = {
 incisor: 'M15 61 C14 50 16 32 19 12 C20 5 24 5 25 12 C28 31 30 48 29 61 Z',
 canine: 'M14 61 C15 46 17 26 19 9 C20 2 23 2 25 9 C28 25 30 44 30 61 Z',
 premolar: 'M11 61 C10 47 11 25 14 12 C16 5 18 10 19 25 L22 41 L25 24 C25 7 29 6 31 13 C35 31 34 48 33 61 Z',
 molar: 'M7 61 C6 50 6 30 9 17 C11 9 14 12 14 23 L17 42 L20 15 C21 6 25 8 25 18 L27 41 L30 24 C30 9 34 10 35 18 C39 33 39 50 37 61 Z',
};
export function ToothIllustration({ id, lower = false, selected, whole }: { id: number; lower?: boolean; selected: string[]; whole: boolean }) {
 const digit = id % 10; const shape = digit >= 6 || id >= 50 && digit >= 4 ? 'molar' : digit >= 4 ? 'premolar' : digit === 3 ? 'canine' : 'incisor';
 const active = (surface: string) => whole || selected.includes(`${id} (${surface})`);
 const surfaces = [
  { key: 'V', points: '7,91 14,99 30,99 37,91' },
  { key: 'M', points: '7,91 14,99 14,113 7,121' },
  { key: 'D', points: '37,91 30,99 30,113 37,121' },
  { key: 'L/P', points: '7,121 14,113 30,113 37,121' },
  { key: 'O/I', points: '14,99 30,99 30,113 14,113' },
 ];
 return <svg className={`odontogram-tooth-art ${lower ? 'lower' : ''}`} viewBox="0 0 44 132" aria-hidden="true"><g className="tooth-anatomy"><path className="tooth-root" d={outlines[shape]} /><path className="tooth-crown" d={shape === 'molar' ? 'M7 63 Q9 59 14 61 Q22 58 29 61 Q36 58 37 64 L37 78 Q36 85 29 84 L14 84 Q7 84 7 78 Z' : 'M12 65 Q12 60 22 60 Q32 60 32 65 L32 78 Q31 85 22 85 Q12 85 12 78 Z'} /><path className="tooth-detail" d={shape === 'molar' ? 'M13 65 Q21 72 31 65 M18 70 L18 80 M27 70 L27 80' : 'M16 66 Q22 63 28 66'} /><g className="tooth-occlusal">{surfaces.map(surface => <polygon key={surface.key} points={surface.points} className={active(surface.key) ? 'surface-selected' : ''} />)}</g></g></svg>;
}