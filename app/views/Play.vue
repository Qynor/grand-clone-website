
<template>
    <section class="how-play" id="howtostart">
        <div class="container">
            <h3>
                {{ t("howtoplay.TITLE")}}
                <a class="btn" href="https://www.youtube.com/watch?v=Y8_yZkxiumk" target="_blank">
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M4.5 16.2V1.80005L16.2 9.20576L4.5 16.2Z" fill="#F1F1F1"></path>
                    </svg>
                    {{ t("howtoplay.SUBTITLE") }}
                </a>
            </h3>
            <div class="how-play__steps">
                <div class="how-play__item">
                    <div class="how-play__badge how-play__badge--white">{{ t("howtoplay.FIRST_STEP") }}</div>
                    <div class="how-play__row">
                        <h4>
                            {{ t("howtoplay.REQUIREMENT_TITLE") }}<br>{{ t("howtoplay.REQUIREMENT_GAME") }}
                        </h4>
                        <div class="how-play__actions">
                        <div v-html="gta"></div>
                        <a href="https://store.steampowered.com/app/271590/Grand_Theft_Auto_V/" target="_blank" rel="noopener" class="btn btn-white white">
                            <img src="https://gta5grand.com/assets/new/img/steam.svg" alt="" />
                            BUY
                        </a>
                    </div>
                </div>
                </div>
                <div class="how-play__divider"></div>
                <div class="how-play__item">
                    <div class="how-play__badge">{{ t("howtoplay.SECOND_STEP") }}</div>
                        <h4>Go to the FIVEM website and download the launcher</h4>
                        <div class="how-play__actions">
                        <a href="https://content.cfx.re/mirrors/client_download/FiveM.exe" class="btn btn-white white">
                            DOWNLOAD FiveM
                            <img src="https://gta5grand.com/assets/new/img/download.svg" alt="">
                            <a href="https://fivem.net/" target="_blank" rel="noopener" class="btn btn-outline">
                                fivem website
                                <img src="https://gta5grand.com/assets/new/img/link.svg" alt="">
                            </a>
                            <img class="how-play__fivem" src="https://gta5grand.com/assets/new/img/fivem.svg" alt="">
                        </a>
                    </div>
                </div>
                <div class="how-play__divider"></div>
                <div class="how-play__item">
                    <div class="how-play__badge how-play__badge-green">{{ t("howtoplay.FINAL_STEP") }}</div>
                    <h4>
                        Installing Fivem and choose
                        <span>Grand RP</span>
                        Server
                    </h4>
                    <button type="button" class="btn btn-outline" @click="store.open('install')">
                        {{ t("howtoplay.DETAILED") }}
                        <img src="https://gta5grand.com/assets/new/img/list-numbered.svg" alt="" />
                    </button>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">

import gta from '~/assets/icons/gta.svg?raw'

const { t } = useI18n()
const store = useModalStore()

</script>

<style scoped lang="css">

.how-play, .how-play h3 {
    margin-bottom: 32px;
}

.how-play h3 {
    color: var(--Dark);
    font-size: 80px;
    font-style: normal;
    font-weight: 900;
    line-height: 80%;
    max-width: 546px;
    position: relative;
    text-transform: uppercase;
}

.how-play h3 .btn {
    position: absolute;
    right: -10px;
    bottom: 0;
}

.how-play__steps, .how-play__item {
    display: flex;
    flex-direction: column;
}

.how-play__steps {
    align-items: center;
    margin-top: 32px;
}

.how-play h4 {
    text-transform: uppercase;
}

.how-play__item {
    background: #7c5bf1;
    border-radius: 32px;
    align-items: flex-start;
    gap: 24px;
    flex-shrink: 0;
    width: 100%;
    position: relative;
    padding: 32px;
}

.how-play__badge {
    border-radius: 4px;
    background: var(--Yellow);
    display: flex;
    padding: 4px 8px;
    align-items: flex-start;
    gap: 10px;
    color: var(--Dark);
    font-size: 17px;
    font-weight: 800;
    line-height: 100%;
    letter-spacing: .34px;
    text-transform: uppercase;
}

.how-play__badge--white {
    background: var(--White);
}

.how-play__row {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: 24px;
    width: 100%;
}

.how-play h4 {
    color: var(--White);
    font-size: 40px;
    font-weight: 800;
    line-height: 100%;
    letter-spacing: .8px;
}

.how-play__actions {
    display: flex;
    align-items: center;
    gap: 12px;
}

.how-play__divider {
    width: 337px;
    max-width: 100%;
    height: 28px;
    overflow: hidden;
    position: relative;
}

.how-play__divider::after {
    content: '';
    position: absolute;
    left: 50%;
    top: 50%;
    width: 28px;
    height: 337px;
    transform: translate(-50%, -50%) rotate(90deg);
    background: url('../assets/icons/playing-border.svg') no-repeat center / contain;
}

.how-play__badge-green {
    background: var(--Green);
}

.how-play h4 span {
    color: var(--Yellow);
}

@media (max-width: 1040px) {
    .how-play h3 {
        font-size: 40px;
        text-align: center;
    }
    .how-play h3 .btn {
        position: static;
        margin: 10px auto 0;
    }
    .how-play__row {
        flex-direction: column;
        align-items: flex-start;
        display: flex;
    }
}

@media (max-width: 767px) {
    .how-play h4 {
        font-size: 28px;
    }
    .how-play__actions {
        flex-wrap: wrap;
    }
}

@media (max-width: 430px) {
    .how-play__actions, .how-play__actions .btn {
        width: 100%;
    }
    .how-play__item .btn {
        width: 100%;
    }
    .how-play__fivem {
        display: none;
    }
}

</style>