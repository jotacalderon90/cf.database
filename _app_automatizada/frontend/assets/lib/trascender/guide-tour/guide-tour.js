const guideTour = function () {

    this.vm = null;

    this.config = {
        storageKey: `filemanager-tour-v1:${window.location.hostname}${window.location.pathname}`,
        steps: [],
        current: 0,
        active: false
    };

    this.spotlight = null;
    this.card = null;
    this.resizeHandler = null;

};

guideTour.prototype.start = async function (vm) {

    this.vm = vm;

    // Definición del recorrido
    this.config.steps = guideSteps;

    this.createDOM();

    this.resizeHandler = () => this.update();

    window.addEventListener('resize', this.resizeHandler);
    window.addEventListener('scroll', this.resizeHandler, true);

    if (!localStorage.getItem(this.config.storageKey)) {
        this.show();
    }

};

guideTour.prototype.createDOM = function () {

    if (this.card) return;

    const html = `
        <div class="tour-container" id="guidedTour" style="display:none">

            <div class="tour-backdrop"></div>

            <div class="tour-spotlight"></div>

            <div class="tour-card card shadow-lg">

                <div class="card-body">

                    <div class="d-flex justify-content-between align-items-center mb-3">

                        <span class="badge text-bg-primary tour-counter"></span>

                        <button type="button"
                            class="btn-close"
                            aria-label="Cerrar"
                            data-tour-action="skip">
                        </button>

                    </div>

                    <h5 class="card-title tour-title"></h5>

                    <p class="card-text text-secondary tour-description"></p>

                    <div class="d-flex justify-content-between align-items-center">

                        <button class="btn btn-link text-secondary text-decoration-none"
                            data-tour-action="skip">
                            Omitir recorrido
                        </button>

                        <div class="d-flex gap-2">

                            <button class="btn btn-outline-secondary"
                                data-tour-action="previous">
                                Anterior
                            </button>

                            <button class="btn btn-primary"
                                data-tour-action="next">
                                Siguiente
                            </button>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', html);

    this.card = document.getElementById('guidedTour');

    this.spotlight = this.card.querySelector('.tour-spotlight');

    // Delegación de eventos
    this.card.addEventListener('click', event => {

        const button = event.target.closest('[data-tour-action]');

        if (!button) return;

        const action = button.dataset.tourAction;

        if (action === 'next') this.next();
        if (action === 'previous') this.previous();
        if (action === 'skip') this.finish();

    });

    this.keyHandler = event => {

        if (!this.config.active) return;

        if (event.key === 'Escape') this.finish();

        if (event.key === 'ArrowRight') this.next();

        if (event.key === 'ArrowLeft') this.previous();

    };

    document.addEventListener('keydown', this.keyHandler);

};

guideTour.prototype.show = function () {

    if (!this.config.steps.length) return;

    this.config.current = 0;
    this.config.active = true;

    this.card.style.display = 'block';

    this.render();

};

guideTour.prototype.render = function () {

    const step = this.config.steps[this.config.current];

    if (!step) return;

    const element = step.target
        ? document.querySelector(step.target)
        : null;

    const title = this.card.querySelector('.tour-title');
    const description = this.card.querySelector('.tour-description');
    const counter = this.card.querySelector('.tour-counter');
    const previous = this.card.querySelector('[data-tour-action="previous"]');
    const next = this.card.querySelector('[data-tour-action="next"]');

    title.textContent = step.title;
    description.textContent = step.description;

    counter.textContent =
        `Paso ${this.config.current + 1} de ${this.config.steps.length}`;

    previous.style.visibility =
        this.config.current === 0 ? 'hidden' : 'visible';

    next.textContent =
        this.config.current === this.config.steps.length - 1
            ? 'Finalizar'
            : 'Siguiente';

    if (element) {

        element.scrollIntoView({
            behavior: 'smooth',
            block: 'center',
            inline: 'nearest'
        });

        // Esperar a que termine el desplazamiento.
        const waitScroll = () => {

            this.update();

            if (!this.config.active) return;

            if (this._scrollTimer) {
                clearTimeout(this._scrollTimer);
            }

            this._scrollTimer = setTimeout(() => {
                this.update();
            }, 350);

        };

        requestAnimationFrame(waitScroll);

    } else {

        this.update();

    }

};

guideTour.prototype.update = function () {

    if (!this.config.active) return;

    const step = this.config.steps[this.config.current];

    const element = step?.target
        ? document.querySelector(step.target)
        : null;

    const backdrop = this.card.querySelector('.tour-backdrop');

    // Restaurar elemento destacado anteriormente.
    document.querySelectorAll('[data-tour-highlight]')
        .forEach(el => {
            el.removeAttribute('data-tour-highlight');
        });

    if (!element || !element.getClientRects().length) {

        this.spotlight.style.display = 'none';
        backdrop.style.display = 'block';

        return;
    }

    // Destacar elemento actual.
    element.setAttribute('data-tour-highlight', '');

    backdrop.style.display = 'none';

    const rect = element.getBoundingClientRect();

    Object.assign(this.spotlight.style, {
        display: 'block',
        top: `${rect.top - 6}px`,
        left: `${rect.left - 6}px`,
        width: `${rect.width + 12}px`,
        height: `${rect.height + 12}px`
    });

    // Posicionar tarjeta junto al elemento.
    this.positionCard(rect);

};

guideTour.prototype.next = function () {

    if (this.config.current < this.config.steps.length - 1) {

        this.config.current++;
        this.render();

    } else {

        this.finish();

    }

};

guideTour.prototype.previous = function () {

    if (this.config.current > 0) {

        this.config.current--;
        this.render();

    }

};

guideTour.prototype.finish = function () {

    this.config.active = false;

    localStorage.setItem(this.config.storageKey, 'completed');

    this.card.style.display = 'none';

    this.spotlight.style.display = 'none';

};

guideTour.prototype.open = function () {

    // Permite volver a ejecutar el tutorial
    this.show();

};

guideTour.prototype.destroy = function () {

    this.finish();

    window.removeEventListener('resize', this.resizeHandler);
    window.removeEventListener('scroll', this.resizeHandler, true);

    document.removeEventListener('keydown', this.keyHandler);

    this.card?.remove();

    this.card = null;
    this.spotlight = null;

};

guideTour.prototype.positionCard = function (rect) {

    const card = this.card.querySelector('.tour-card');

    const margin = 16;
    const gap = 14;

    const cardWidth = card.offsetWidth;
    const cardHeight = card.offsetHeight;

    const space = {
        top: rect.top - margin,
        bottom: window.innerHeight - rect.bottom - margin,
        left: rect.left - margin,
        right: window.innerWidth - rect.right - margin
    };

    let position = 'bottom';

    // Prioridad: abajo, arriba, derecha, izquierda.
    if (space.bottom >= cardHeight + gap) {
        position = 'bottom';
    } else if (space.top >= cardHeight + gap) {
        position = 'top';
    } else if (space.right >= cardWidth + gap) {
        position = 'right';
    } else if (space.left >= cardWidth + gap) {
        position = 'left';
    } else {
        // Si no hay espacio suficiente, usar la zona más amplia.
        position = Object.keys(space).reduce((a, b) =>
            space[a] > space[b] ? a : b
        );
    }

    let top;
    let left;

    switch (position) {

        case 'bottom':
            top = rect.bottom + gap;
            left = rect.left + rect.width / 2 - cardWidth / 2;
            break;

        case 'top':
            top = rect.top - cardHeight - gap;
            left = rect.left + rect.width / 2 - cardWidth / 2;
            break;

        case 'right':
            top = rect.top + rect.height / 2 - cardHeight / 2;
            left = rect.right + gap;
            break;

        case 'left':
            top = rect.top + rect.height / 2 - cardHeight / 2;
            left = rect.left - cardWidth - gap;
            break;
    }

    // Evitar que la tarjeta salga de la pantalla.
    left = Math.max(margin,
        Math.min(left, window.innerWidth - cardWidth - margin)
    );

    top = Math.max(margin,
        Math.min(top, window.innerHeight - cardHeight - margin)
    );

    Object.assign(card.style, {
        top: `${top}px`,
        left: `${left}px`,
        bottom: 'auto',
        right: 'auto'
    });

};

app.modules.guideTour = guideTour;