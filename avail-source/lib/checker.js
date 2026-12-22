// Route logic carried over from the September prototype. A counsellor must sign this off before launch.
export const QUAL = {
  'WAEC / NECO': ['5+ credits incl. English and Maths', 'Fewer than 5 credits'],
  'A-level / JUPEB / Foundation': ['Strong grades', 'Average grades'],
  OND: ['Upper credit or distinction', 'Lower credit or pass'],
  HND: ['Upper credit or distinction', 'Lower credit or pass'],
  "Bachelor's degree": ['First class', 'Second class upper (2:1)', 'Second class lower (2:2)', 'Third class or pass'],
  "Master's degree": ['Distinction or merit', 'Pass'],
};
export const DEST = ['UK', 'Canada', 'Germany', 'USA', 'Ireland', 'Australia', 'Malaysia', 'Poland', 'Turkey', 'Cyprus', 'Dubai', 'Not sure yet'];
const R = {
  'WAEC / NECO|0': [["Foundation year, then a bachelor's degree", 'The usual route when you go straight from WAEC or NECO.'], ['International Year One', 'Offered by some universities if your grades are strong.']],
  'WAEC / NECO|1': [['Foundation or pathway programme', 'Some will consider you after a counsellor reviews your result.'], ['Resit one or two subjects', 'A better WAEC or NECO result opens more schools.']],
  'A-level / JUPEB / Foundation|0': [["Year 1 of a bachelor's degree", 'Direct entry at most universities.'], ['Year 2 entry', 'Possible at some universities.']],
  'A-level / JUPEB / Foundation|1': [["Year 1 of a bachelor's degree", 'Direct entry at many universities.'], ['International Year One', 'A supported first year.']],
  'OND|0': [['Year 1 entry or International Year One', 'Your OND can count towards entry.'], ['Foundation year', 'A backup for competitive courses.']],
  'OND|1': [["Foundation year, then a bachelor's degree", 'A supported way in.']],
  'HND|0': [['Top-up degree', "The final year of a bachelor's, built for HND holders."], ["Direct master's", 'At universities that accept HND.'], ["Pre-master's programme", "Prepares you for a master's at more schools."]],
  'HND|1': [['Top-up degree', "The final year of a bachelor's, built for HND holders."], ["Pre-master's, then a master's", 'A supported route to postgraduate study.']],
  "Bachelor's degree|0": [["Direct entry to a master's", 'Open at most universities.'], ['Research master’s (MRes)', 'If you are thinking about a PhD.']],
  "Bachelor's degree|1": [["Direct entry to a master's", 'Open at most universities.'], ['Research master’s (MRes)', 'If you are thinking about a PhD.']],
  "Bachelor's degree|2": [["Direct entry to a master's", 'Many universities accept a 2:2.'], ["Pre-master's programme", 'For more selective universities.']],
  "Bachelor's degree|3": [["Master's at schools that accept third class", 'They exist, and your counsellor knows which to try.'], ["Pre-master's programme", "A supported route into a master's."]],
  "Master's degree|0": [['PhD or MRes', 'If your research interest is clear.'], ["A second master's", 'To move into a new field.']],
  "Master's degree|1": [["A second master's", 'To move into a new field.'], ['MRes, then PhD', 'A step up to doctoral study.']],
};
export const routes = (q, g) => R[`${q}|${g}`] || [];
