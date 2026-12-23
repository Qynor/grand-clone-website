
<template>
    <section class="enjoy">
        <div class="container">
            <h3>{{ t("enjoy.TITLE") }}</h3>
            <div class="enjoy-wrapper">
                <h4>{{ t("enjoy.TEXT1") }}</h4>
                <h5>{{ t("enjoy.TEXT2") }}</h5>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">

const { t } = useI18n()

</script>

<style scoped lang="css">

.enjoy {
    margin-bottom: 142px;
}

.enjoy-wrapper {
    width: 100%;
    height: 333px;
    border-radius: 24px;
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

.enjoy h4 {
    background: var(--Yellow);
    color: var(--Dark);
    align-items: center;
    max-width: 563px;
    line-height: 90%;
    margin: 0 auto;
    text-transform: uppercase;
    font-style: normal;
    text-align: center;
    font-weight: 900;
}

.enjoy h5 {
    height: 170px;
    align-items: flex-start;
    background: #ee0b4b;
    max-width: 341px;
    color: var(--White);
    font-size: 40px;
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
}

</style>