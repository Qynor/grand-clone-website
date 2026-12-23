
<template>
    <header :class="{ 'header-mobile--open': __storedefault.isHamburger }">
        <div class="header-left">
            <RouterLink to="/">
                <div v-html="logo" class="logo"></div>
            </RouterLink>
            <div class="lang">
                <div class="lang-button" @click="isOpenLocaleMenu = true">
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path class="bb" fill-rule="evenodd" clip-rule="evenodd" d="M2.36426 6.06689L3.63705 4.7941L9.18815 10.3452L14.7393 4.7941L16.0121 6.06689L9.18815 12.8908L2.36426 6.06689Z" fill="#151617"></path>
                    </svg>
                    <div v-html="showCurrentLocaleObjectFlag"></div>
                </div>
                <div class="lang-dropdown" :class="{ 'isopen': isOpenLocaleMenu }">
                    <li v-for="(flag, lang) in flagFiles" :key="lang">
                        <div v-html="flag" @click="setLocale(lang)"></div>
                    </li>
                </div>
            </div>
        </div>
        <nav class="header-nav">
            <RouterLink v-for="item in routeItems" :to="item.path" class="nav-item">
                {{ item.label }}
            </RouterLink>
        </nav>
        <div class="header-total">
            <span>432</span>
            <div v-html="profile"></div>
            <p>{{ t("statistics.TOTAL_ONLINE") }}</p>
        </div>
        <button type="button" class="btn btn-play" @click="store.open('register')">
            <div v-html="walk"></div>
            <p>{{ t("hero.START_BUTTON") }}</p>
        </button>
        <div class="header-burger" @click="__storedefault.toggleHamburger">

        <svg class="burger-open" width="42" height="42" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="5" y="8" width="32" height="4" rx="2" fill="#151617"></rect>
            <rect x="5" y="19" width="32" height="4" rx="2" fill="#151617"></rect>
            <rect x="5" y="30" width="32" height="4" rx="2" fill="#151617"></rect>
        </svg>

        <svg class="burger-close" width="42" height="42" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="11" y="8" width="32" height="4" rx="2" transform="rotate(45 11 8)" fill="#F1F1F1"></rect>
            <rect x="8" y="31" width="32" height="4" rx="2" transform="rotate(-45 8 31)" fill="#F1F1F1"></rect>
        </svg>

        </div>
    </header>
</template>

<script setup lang="ts">

import logo from '~/assets/icons/logo.svg?raw'
import profile from '~/assets/icons/profile.svg?raw'
import walk from '~/assets/icons/walk.svg?raw'

import flagUSA from '~/assets/flags/flag-usa.svg?raw'
import flagGermany from '~/assets/flags/flag-germany.svg?raw'
import flagSpain from '~/assets/flags/flag-spain.svg?raw'
import flagFrance from '~/assets/flags/flag-france.svg?raw'
import flagItaly from '~/assets/flags/flag-italy.svg?raw'
import flagJapan from '~/assets/flags/flag-japan.svg?raw'
import flagBrazil from '~/assets/flags/flag-brazil.svg?raw'
import flagSerbia from '~/assets/flags/flag-serbia.svg?raw'
import { getRouteItems, type RouteItemType } from '~/route'
import { useModalStore } from '@/stores/modal'

const { locale, setLocale, t } = useI18n()

const routeItems = computed<RouteItemType[]>(() => getRouteItems(t))

const store = useModalStore()
const __storedefault = useDefaultStore()

const isOpenLocaleMenu = ref(false);

const flagFiles = {
    en: flagUSA,
    de: flagGermany,
    es: flagSpain,
    fr: flagFrance,
    it: flagItaly,
    jp: flagJapan,
    pt: flagBrazil,
    rs: flagSerbia
}

const showCurrentLocaleObjectFlag = computed(() => {
    return flagFiles[locale.value] ?? ''
})

</script>

<style>
header {
    background-color: var(--White);
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 10;
    align-items: center;
    display: flex;
    padding: 12px 12px 12px 22px;
    justify-content: space-between;
    align-self: stretch;
}

.header-left {
    display: flex;
    align-items: center;
    gap: 32px;
}

.lang {
    position: relative;
}

.lang-button {
    display: flex;
    align-items: center;
    gap: 4px;
    cursor: pointer;
    position: relative;
    z-index: 1;
}

.lang-dropdown {
    position: absolute;
    right: -8px;
    border-radius: 12px;
    background: var(--Dark);
    padding: 34px 8px 4px;
    top: -4px;
    opacity: 0;
    visibility: hidden;
    transition: .2s;
}

.lang-dropdown li {
    opacity: .4;
    transition: .2s;
}

.lang-dropdown li:hover {
    opacity: 1;
    cursor: pointer;
}

.lang-dropdown.isopen {
    opacity: 1;
    visibility: visible;
}

.nav-item {
    color: var(--Dark);
    font-size: 16px;
    text-align: center;
    font-weight: 700;
    font-style: normal;
    letter-spacing: .64px;
    display: inline-flex;
    padding: 12px 20px;
    gap: 4px;
    border-radius: 8px;
    transition: .2s;
    line-height: 100%;
    text-transform: uppercase;
    text-decoration: none;
}

.nav-item:hover {
    background: var(--Yellow);
}

.header-total {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 12px 32px;
}

.header-total span {
    font-size: 32px;
    font-weight: 900;
    color: var(--Dark);
    line-height: 100%;
}

.header-total p {
    color: #7c5bf1;
    font-size: 16px;
    font-weight: 700;
    letter-spacing: .64px;
    text-transform: uppercase;
}

.header-burger {
    display: none;
}

.header-mobile--open {
    background: rgb(22, 22, 22);
}

.header-mobile--open .bb {
    fill: #fff;
}

.header-mobile--open .burger-close {
    display: flex;
}

.burger-close {
    display: none;
}

@media (max-width: 1040px) {
    .header-nav,
    .header-total,
    header .btn-play {
        display: none;
    }
    .header-burger {
        display: flex;
    }
}

</style>
