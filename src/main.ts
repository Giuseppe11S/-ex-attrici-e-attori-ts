
type Person = {
  readonly id: number
  readonly name: string,
  birth_year: number,
  death_year?: number,
  biography: string,
  image: string
}

type Actress = Person & {
  most_famous_movies: [string, string, string];
  awards: string,
  nationality: 'American' | 'British' | 'Australian' |  'Israeli-American' | 
  'South African' |  'French' |  'Indian' |  'Israeli' | 'Spanish' | 'South Korean' |  'Chinese'
}

function isActress(dati: unknown): dati is Actress{
  if(
    dati && 
    typeof dati === 'object' &&
    'id' in dati &&
    typeof dati.id === 'number' &&
    'nome' in dati &&
    typeof dati.nome === 'string' &&
    'email' in dati &&
    typeof dati.email === 'string' 
  ){
    return true;
  }
  return false;
}


async function getActress(id: number): Promise<Actress | null> {
  try {
    const response = await fetch(`http://localhost:3333/actresses/${id}`);
    if(!response.ok){
      throw new Error(`Errore HTTP ${response.status}: ${response.statusText}`)
    }
    const dati: unknown =  await response.json();
    if(!isActress(dati)){
      throw new Error('Formato dei dati non valido')
    }
    return dati;
  } catch(error) {
    console.log('Errore nella ricezione dei dati', error);
    return null;
  } 
}

async function getAllActresses(): Promise<Actress[]> {
  try {
    const response = await fetch("http://localhost:3333/actresses");

    if (!response.ok) {
      throw new Error(`Errore HTTP ${response.status}: ${response.statusText}`);
    }

    const data: unknown = await response.json();
    if(Array.isArray(data)) return data.filter(isActress);
    return [];

  } catch (error) {
    console.error("Errore nella ricezione dei dati:", error);
    return [];
  }
}

async function getActresses(ids: number[]): Promise<(Actress | null)[]> {
  const promises = ids.map(id => getActress(id));

  const results = await Promise.all(promises);

  return results;
}