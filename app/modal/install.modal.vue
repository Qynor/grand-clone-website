<template>
    <div class="install">
        <h3 class="install-title">{{ t("modal.INSTALL_TITLE") }}</h3>
        <div class="install-rows">
            <div class="install-row">
                <p>Select a location to save the game</p>
                <div class="install-media">
                    <img src="https://gta5grand.com/assets/new/img/install/install-location.png" alt="" />
                </div>
            </div>
            <div class="install-row">
                <p>Run the FiveM.exe installer</p>
                <div class="install-media">
                    <img src="https://gta5grand.com/assets/new/img/install/install-location.png" alt="" />
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">

const { t } = useI18n()

</script>

<style scoped lang="css">
.install {
    max-width: 800px;
    width: 100%;
    background: var(--White);
    padding: 24px;
    border-radius: 12px;
    display: flex;
    flex-direction: column;
    gap: 24px;
    flex-shrink: 0;
}

.install-title,
.install-row>p {
    color: var(--Dark);
    font-size: 44px;
    font-weight: 900;
    line-height: 80%;
    text-transform: uppercase;
}

.install-row {
    align-items: flex-start;
    display: flex;
    gap: 24px;
    border-radius: 12px;
    background: #cecece;
    padding: 8px;
}

.install-media {
    display: flex;
    flex: 1;
    gap: 8px;
    width: 100%;
    min-width: 0;
}

.install-media img {
    display: block;
    width: 100%;
    border-radius: 8px;
    height: auto;
    pointer-events: none;
}

.install-row > p {
    font-size: 20px;
    font-weight: 700;
    line-height: 100%;
    letter-spacing: .4px;
    width: 207px;
    flex-shrink: 0;
}

</style>