import RandomText from './RandomText.jsx'

async function getAdvice(signal) {
  const response = await fetch('https://api.adviceslip.com/advice', { cache: 'no-store', signal })
  if (!response.ok) throw new Error('Advice Slip request failed')
  const { slip } = await response.json()
  return { text: slip.advice }
}

export default function RandomAdvice() {
  return (
    <RandomText
      title="Random Advice"
      buttonLabel="Give me another!"
      getText={getAdvice}
      errorMessage="Could not load advice. Try again."
    />
  )
}
