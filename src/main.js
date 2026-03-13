import './style.css'

const app = document.querySelector('#app')

app.innerHTML = `
  <main class="min-h-screen bg-slate-950 text-slate-100">
    <section class="mx-auto max-w-6xl px-6 py-10">
      <header class="mb-10">
        <p class="mb-2 inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-sm text-cyan-300">
          Finanzas personales
        </p>
        <h1 class="text-4xl font-bold tracking-tight sm:text-5xl">
          Dream Life Calculator
        </h1>
        <p class="mt-4 max-w-3xl text-lg text-slate-300">
          Calcula cuánto necesitas ganar, ahorrar e invertir para acercarte al estilo de vida que quieres.
        </p>
      </header>

      <section class="grid gap-6 lg:grid-cols-2">
        <article class="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-2xl shadow-slate-950/30">
          <h2 class="mb-6 text-2xl font-semibold">Tus datos</h2>

          <form id="calculator-form" class="space-y-6">
            <div>
              <label for="income" class="mb-2 block text-sm font-medium text-slate-200">
                Ingresos mensuales (€)
              </label>
              <input
                id="income"
                name="income"
                type="number"
                min="0"
                step="50"
                value="2200"
                class="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
              />
            </div>

            <div>
              <label for="expenses" class="mb-2 block text-sm font-medium text-slate-200">
                Gastos mensuales (€)
              </label>
              <input
                id="expenses"
                name="expenses"
                type="number"
                min="0"
                step="50"
                value="1200"
                class="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
              />
            </div>

            <div>
              <label for="dreamPercent" class="mb-2 block text-sm font-medium text-slate-200">
                % del sueldo que quieres dedicar a tu estilo de vida ideal
              </label>
              <div class="flex items-center gap-4">
                <input
                  id="dreamPercent"
                  name="dreamPercent"
                  type="range"
                  min="10"
                  max="80"
                  step="1"
                  value="50"
                  class="w-full accent-cyan-400"
                />
                <span
                  id="dreamPercentValue"
                  class="min-w-14 rounded-xl bg-slate-800 px-3 py-2 text-center font-semibold text-cyan-300"
                >
                  50%
                </span>
              </div>
            </div>

            <div>
              <label for="targetSavings" class="mb-2 block text-sm font-medium text-slate-200">
                Ahorro mensual objetivo (€)
              </label>
              <input
                id="targetSavings"
                name="targetSavings"
                type="number"
                min="0"
                step="50"
                value="600"
                class="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
              />
            </div>

            <div>
              <label for="returnRate" class="mb-2 block text-sm font-medium text-slate-200">
                Rentabilidad anual estimada (%)
              </label>
              <input
                id="returnRate"
                name="returnRate"
                type="number"
                min="0"
                step="0.1"
                value="5"
                class="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
              />
            </div>

            <div>
              <label for="years" class="mb-2 block text-sm font-medium text-slate-200">
                Años de planificación
              </label>
              <input
                id="years"
                name="years"
                type="number"
                min="1"
                step="1"
                value="10"
                class="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
              />
            </div>

            <div class="flex flex-wrap gap-3">
              <button
                type="button"
                id="resetBtn"
                class="rounded-2xl border border-slate-700 px-5 py-3 font-semibold text-slate-100 transition hover:border-slate-500 hover:bg-slate-800"
              >
                Restablecer
              </button>

              <button
                type="button"
                id="saveBtn"
                class="rounded-2xl bg-cyan-400 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"
              >
                Guardar datos
              </button>
            </div>
          </form>
        </article>

        <article class="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-2xl shadow-slate-950/30">
          <h2 class="mb-6 text-2xl font-semibold">Resultados</h2>

          <div class="grid gap-4 sm:grid-cols-2">
            <div class="rounded-2xl border border-slate-800 bg-slate-950 p-4">
              <p class="text-sm text-slate-400">Ahorro disponible actual</p>
              <p id="currentSavingsResult" class="mt-2 text-2xl font-bold text-cyan-300">0 €</p>
            </div>

            <div class="rounded-2xl border border-slate-800 bg-slate-950 p-4">
              <p class="text-sm text-slate-400">Salario ideal estimado</p>
              <p id="idealSalaryResult" class="mt-2 text-2xl font-bold text-emerald-300">0 €</p>
            </div>

            <div class="rounded-2xl border border-slate-800 bg-slate-950 p-4">
              <p class="text-sm text-slate-400">Capital acumulado final</p>
              <p id="futureValueResult" class="mt-2 text-2xl font-bold text-violet-300">0 €</p>
            </div>

            <div class="rounded-2xl border border-slate-800 bg-slate-950 p-4">
              <p class="text-sm text-slate-400">Estado</p>
              <p id="statusResult" class="mt-2 text-base font-semibold text-amber-300">Calculando...</p>
            </div>
          </div>
        </article>
      </section>
    </section>
  </main>
`

const form = document.getElementById('calculator-form')
const incomeInput = document.getElementById('income')
const expensesInput = document.getElementById('expenses')
const dreamPercentInput = document.getElementById('dreamPercent')
const targetSavingsInput = document.getElementById('targetSavings')
const returnRateInput = document.getElementById('returnRate')
const yearsInput = document.getElementById('years')

const dreamPercentValue = document.getElementById('dreamPercentValue')
const currentSavingsResult = document.getElementById('currentSavingsResult')
const idealSalaryResult = document.getElementById('idealSalaryResult')
const futureValueResult = document.getElementById('futureValueResult')
const statusResult = document.getElementById('statusResult')

const saveBtn = document.getElementById('saveBtn')
const resetBtn = document.getElementById('resetBtn')

const STORAGE_KEY = 'dream-life-calculator-data'

function formatCurrency(value) {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(value)
}

function getNumericValue(input) {
  const value = Number(input.value)
  return Number.isFinite(value) ? value : 0
}

function calculateFutureValue(monthlyContribution, annualRate, years) {
  const months = years * 12
  const monthlyRate = annualRate / 100 / 12

  if (months <= 0 || monthlyContribution <= 0) {
    return 0
  }

  if (monthlyRate === 0) {
    return monthlyContribution * months
  }

  return monthlyContribution * (((1 + monthlyRate) ** months - 1) / monthlyRate)
}

function calculateApp() {
  const income = getNumericValue(incomeInput)
  const expenses = getNumericValue(expensesInput)
  const dreamPercent = getNumericValue(dreamPercentInput)
  const targetSavings = getNumericValue(targetSavingsInput)
  const returnRate = getNumericValue(returnRateInput)
  const years = getNumericValue(yearsInput)

  dreamPercentValue.textContent = `${dreamPercent}%`

  const currentSavings = income - expenses
  const dreamLifestyleCost = income * (dreamPercent / 100)
  const idealSalary = dreamLifestyleCost + expenses + targetSavings
  const futureValue = calculateFutureValue(targetSavings, returnRate, years)

  let statusMessage = ''

  if (income <= 0) {
    statusMessage = 'Introduce tus ingresos para obtener un cálculo útil.'
  } else if (expenses > income) {
    statusMessage = 'Tus gastos superan tus ingresos. Primero hay que equilibrar el presupuesto.'
  } else if (currentSavings < targetSavings) {
    statusMessage = 'Tu ahorro actual es menor que tu objetivo. Revisa gastos o aumenta ingresos.'
  } else {
    statusMessage = 'Vas por buen camino. Tu ahorro actual ya alcanza tu objetivo mensual.'
  }

  currentSavingsResult.textContent = formatCurrency(currentSavings)
  idealSalaryResult.textContent = formatCurrency(idealSalary)
  futureValueResult.textContent = formatCurrency(futureValue)
  statusResult.textContent = statusMessage
}

function saveData() {
  const data = {
    income: incomeInput.value,
    expenses: expensesInput.value,
    dreamPercent: dreamPercentInput.value,
    targetSavings: targetSavingsInput.value,
    returnRate: returnRateInput.value,
    years: yearsInput.value,
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  statusResult.textContent = 'Datos guardados en tu navegador.'
}

function loadData() {
  const savedData = localStorage.getItem(STORAGE_KEY)

  if (!savedData) {
    calculateApp()
    return
  }

  const data = JSON.parse(savedData)

  incomeInput.value = data.income ?? 2200
  expensesInput.value = data.expenses ?? 1200
  dreamPercentInput.value = data.dreamPercent ?? 50
  targetSavingsInput.value = data.targetSavings ?? 600
  returnRateInput.value = data.returnRate ?? 5
  yearsInput.value = data.years ?? 10

  calculateApp()
}

function resetData() {
  incomeInput.value = 2200
  expensesInput.value = 1200
  dreamPercentInput.value = 50
  targetSavingsInput.value = 600
  returnRateInput.value = 5
  yearsInput.value = 10

  localStorage.removeItem(STORAGE_KEY)
  calculateApp()
  statusResult.textContent = 'Valores restablecidos.'
}

form.addEventListener('input', calculateApp)
saveBtn.addEventListener('click', saveData)
resetBtn.addEventListener('click', resetData)

loadData()