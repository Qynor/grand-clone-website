
<template>
    <section class="enjoy">
        <div class="container">
            <h3>{{ t("enjoy.TITLE") }}</h3>
            <div class="enjoy-wrapper">
                <h4>{{ t("enjoy.TEXT1") }}</h4>
                <h5>{{ t("enjoy.TEXT2") }}</h5>
                <img src="../assets/img/car.webp" alt="" class="enjoy-car" />
                <button type="button" class="enjoy-btn enjoy-btn--two" @click="store.open('register')">
                    {{ t("enjoy.BUTTON_TEXT") }}
                </button>
                <button type="button" class="enjoy-btn enjoy-btn--one" @click="store.open('register')">
                    {{ t("enjoy.BUTTON_TEXT") }}
                </button>
                <button type="button" class="enjoy-btn enjoy-btn--three" @click="store.open('register')">
                    {{ t("enjoy.BUTTON_TEXT") }}
                </button>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">

const store = useModalStore()

const { t } = useI18n()

</script>

<style scoped lang="css">

.enjoy {
    margin-bottom: 142px;
}

.enjoy-wrapper {
    width: 100%;
    height: 333px;
    border-radius: 242px;
    position: relative;
    background: url('../assets/img/bg-enjoy.webp') no-repeat center / cover;
}

.enjoy h3 {
    color: #7c5bf1;
    font-size: 44px;
    line-height: 80%;
    margin-bottom: 45px;
    text-align: center;
    font-weight: 900;
    text-transform: uppercase;
}

.enjoy h4,
.enjoy h5 {
    margin: 0 auto;
    padding: 10px 32px;
    font-weight: 900;
    position: relative;
    text-transform: uppercase;
    text-align: center;
    top: -13px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.enjoy h4 {
    color: var(--Dark);
    line-height: 90%;
    max-width: 563px;
    background: var(--Yellow);
    flex-direction: column;
    font-size: 62px;
}

.enjoy h5 {
    --bg: #ee0b4b;

    color: var(--White);
    text-align: center;
    background: var(--bg);
    font-size: 40px;
    height: 170px;
    align-items: flex-start;
    max-width: 341px;
}

.enjoy-car {
    position: absolute;
    bottom: -110px;
    max-width: 100%;
}

.enjoy-btn {
    width: 100px;
    height: 100px;
    border-radius: 50%;
    padding: 24px;
    font-weight: 800;
    color: var(--Dark);
    letter-spacing: .72px;
    position: absolute;
    z-index: 1;
    cursor: pointer;
    transition: .2s;
    font-size: 18px;
    align-items: center;
    background: var(--White);
    text-align: center;
    justify-content: center;
    text-transform: uppercase;
}

.enjoy-btn--one {
    left: 46px;
    bottom: 84px;
}

.enjoy-btn--two {
    transform: translateX(-50%);
    bottom: 24px;
    left: 50%;
}

.enjoy-btn--three {
    bottom: 42px;
    right: 6px;
}

.enjoy-btn:hover {
    background: var(--Yellow);
}

@media (max-width: 1040px) {
    .enjoy-wrapper {
        background: 0 0;
        height: auto;
    }
    .enjoy h4 {
        font-size: 32px;
        padding: 10px 32px;
    }
    .enjoy h5 {
        max-width: 100%;
        width: 100%;
    }
    .enjoy .container {
        padding: 0;
    }
    .enjoy-car {
        width: 768px;
        max-width: 768px;
        left: 50%;
        transform: translateX(-50%);
    }
}

</style>