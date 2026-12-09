import RandomText from './RandomText.jsx'

async function getQuote(signal) {
  const response = await fetch('https://dummyjson.com/quotes/random', { cache: 'no-store', signal })
  if (!response.ok) throw new Error('DummyJSON request failed')
  const { quote, author } = await response.json()
  return { text: quote, author }
}

export default function RandomQuote() {
  return (
    <RandomText
      title="Random Quote"
      buttonLabel="New Quote"
      getText={getQuote}
      errorMessage="Could not load a quote. Try again."
    />
  )
}
