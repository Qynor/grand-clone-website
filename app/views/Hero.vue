
<template>
    <section class="hero">
        <div class="container">
            <div class="hero-wrapper">
                <h1>
                    {{ t("hero.TITLE") }}
                </h1>
                <p class="hero-desc">
                    {{ t("hero.DESCRIPTION") }}
                </p>
                <button type="button" class="btn btn-white" @click="store.open('register')">
                    <svg width="19" height="18" viewBox="0 0 19 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10.4001 4.49999C11.3943 4.49999 12.2001 3.69411 12.2001 2.69999C12.2001 1.70588 11.3943 0.899994 10.4001 0.899994C9.40603 0.899994 8.60015 1.70588 8.60015 2.69999L8.60008 4.83049L6.80305 4.60586C5.89974 4.49295 5.05432 5.07224 4.83353 5.9554L4.12695 8.78171L5.87321 9.21828L6.57979 6.39196L8.40694 6.62036L7.71629 9.72827L7.30437 12.1998L4.32276 15.6073L5.6774 16.7926L8.65901 13.3851C8.87917 13.1335 9.02491 12.8255 9.07988 12.4957L9.24445 11.5083L11.3001 13.05V17.1H13.1001V13.05C13.1001 12.4834 12.8333 11.9499 12.3801 11.61L9.60461 9.52839L10.1286 7.17048L11.3304 7.7714C11.9082 8.06028 12.5964 8.01743 13.1339 7.65912L15.3993 6.14884L14.4009 4.65115L12.1354 6.16143L10.4001 5.29376L10.4001 4.49999Z" fill="#151617"></path>
                    </svg>
                    {{ t("hero.START_BUTTON") }}
                </button>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
import { useModalStore } from '~/stores/modal';


const { t } = useI18n();

const store = useModalStore()

</script>

<style scoped lang="css">

.hero {
    background: url('../assets/img/hero.jpg') no-repeat center / cover;
    position: relative;
    min-height: 900px;
    margin-top: 71px;
}

.hero {
    display: flex;
    align-items: center;
}

.hero .container {
    max-width: 1440px;
}

.hero-wrapper {
    display: flex;
    flex-direction: column;
    text-align: center;
}

.btn-white {
    color: var(--Dark);
    background: var(--Yellow);
    backdrop-filter: blur(12px);
    padding: 24px 44px;
}

.btn-white:hover {
    background: linear-gradient(0deg,rgba(255,255,255,.4) 0%,rgba(255,255,255,.4) 100%),var(--Yellow, #FFDE2A)
}

.hero .btn {
    margin: 20px auto 36px;
}

.hero h1 {
    text-shadow: 0 0 44px rgba(0,0,0,.8);
    font-size: 72px;
    line-height: 80%;
    max-width: 694px;
    margin: 0 auto 12px
}

.hero-desc {
    text-shadow: 0 0 24px rgba(0,0,0,.8);
    font-size: 20px;
    line-height: 100%;
    letter-spacing: .8px
}

.hero h1,
.hero-desc {
    color: #fff;
    text-align: center;
    font-style: normal;
    font-weight: 900;
    text-transform: uppercase
}

@media (max-width: 1040px) {
    .hero {
        min-height: 624px;
    }
    .hero * {
        position: relative;
        z-index: 1;
    }
    .hero::after {
        background: rgba(21, 22, 23, 0.6);
        top: 0;
        left: 0;
        height: 100%;
        position: absolute;
        right: 0;
        content: '';
        display: block;
    }
    .hero h1 {
        font-size: 32px;
        font-weight: 900;
        line-height: 80%;
    }
}

</style>