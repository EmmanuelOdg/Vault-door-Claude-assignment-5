const statusText = document.querySelector('#status');

const codeInput = document.querySelector('#codeInput');

const charCount = document.querySelector('#charCount');

const attempts = document.querySelector('#attempts');

const message = document.querySelector('#message');

const unlockBtn = document.querySelector('#unlockBtn');

const toggleBtn = document.querySelector('#toggleBtn');

const log = document.querySelector('#log');

class VaultError extends Error {
    constructor(message) {
        super(message);
        this.name = 'VaultError';
    }
}
let count = 0;

function createVault(secretCode, maxAttempts) {
    let attemptsLeft = maxAttempts;
    let unlocked = false;

    return {
        tryCode(code) {
            if (attemptsLeft <= 0) {
                throw new VaultError(
                    'No Attempts Left, Kindly reset',
                );
            }

            if (unlocked) {
                throw new VaultError(
                    'Vault is already unlocked, kindly reset',
                );
            }

            if (code.length !== 4) {
                throw new VaultError(
                    'Password length must be 4',
                );
            }

            if (code === secretCode) {
                unlocked = true;
                return true;
            } else {
                attemptsLeft = attemptsLeft - 1;
                return false;
            }
        },

        getAttemptsLeft() {
            return attemptsLeft;
        },

        isLocked() {
            return attemptsLeft <= 0;
        },

        reset() {
            attemptsLeft = maxAttempts;
            unlocked = false;
        },
    };
}

let Vault = createVault('1111', 3);

function handleTyping() {
    charCount.textContent = `${codeInput.value.length} / 4`;
}

function handleUnlock() {
    try {
        const list = document.createElement('li');
        const span1 = document.createElement('span');
        const span2 = document.createElement('span');
        list.classList.add(
            'flex',
            'justify-between',
            'items-center',
            'rounded-lg',
            'border',
            'border-slate-700',
            'bg-slate-950',
            'px-4',
            'py-2',
            'text-sm',
        );
        span1.classList.add('text-slate-400');
        span2.classList.add(
            'rounded-full',
            'px-3',
            'py-1',
            'text-xs',
            'font-bold',
        );
        if (Vault.tryCode(codeInput.value)) {
            statusText.textContent = 'ACCESS GRANTED';
            statusText.classList.remove(
                'text-slate-300',
                'border-slate-700',
                'text-red-400',
                'border-red-400',
            );
            statusText.classList.add(
                'text-emerald-400',
                'border-emerald-400',
            );
            span2.textContent = 'GRANTED';
            span2.classList.add(
                'bg-emerald-500/10',
                'text-emerald-400',
            );
        } else {
            statusText.textContent = 'ACCESS DENIED';
            statusText.classList.remove(
                'text-slate-300',
                'border-slate-700',
            );
            statusText.classList.add(
                'text-red-400',
                'border-red-400',
            );
            span2.textContent = 'DENIED';
            span2.classList.add(
                'bg-red-500/10',
                'text-red-400',
            );
        }
        count = count + 1;
        attempts.textContent = Vault.getAttemptsLeft();
        message.textContent = '';

        if (Vault.isLocked()) {
            unlockBtn.setAttribute('disabled', '');
            statusText.textContent = 'JAMMED';
            message.textContent =
                'No attempts left. Click Reset.';
        }

        span1.textContent = `Attempt ${count} `;

        list.append(span1, span2);
        log.append(list);

        codeInput.value = '';
        handleTyping();
    } catch (error) {
        message.textContent = error.message;
    }
}

function handleReset() {
    Vault.reset();
    attempts.textContent = Vault.getAttemptsLeft();
    unlockBtn.removeAttribute('disabled');
    statusText.textContent = 'LOCKED';
    statusText.classList.remove(
        'text-emerald-400',
        'border-emerald-400',
        'text-red-400',
        'border-red-400',
    );
    statusText.classList.add(
        'text-slate-300',
        'border-slate-700',
    );
    message.textContent = '';
    codeInput.value = '';
    handleTyping();
    count = 0;
    log.innerHTML = '';
}

function toggleCode() {
    let type = codeInput.getAttribute('type');
    if (type === 'password') {
        codeInput.setAttribute('type', 'text');
    } else {
        codeInput.setAttribute('type', 'password');
    }
    if (toggleBtn.textContent === 'Show') {
        toggleBtn.textContent = 'Hide';
    } else {
        toggleBtn.textContent = 'Show';
    }
}
