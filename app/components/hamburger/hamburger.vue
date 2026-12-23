
<template>
    <div class="hamburger" :class="{ 'hamburger--open': store.isHamburger }">
        <nav class="hamburger-mobile--menu">
            <li v-for="item in __hamburger__items__">
                <RouterLink :to="item.path">
                    {{ item.label }}
                </RouterLink>
            </li>
        </nav>
    </div>
</template>

<script setup lang="ts">
import { getRouteItems, type RouteItemType } from '~/route';

const { t } = useI18n()

const store = useDefaultStore()

const __hamburger__items__ = computed<RouteItemType[]>(() => getRouteItems(t))

</script>

<style scoped lang="css">

.hamburger {
    position: fixed;
    width: 100%;
    height: 100%;
    background: rgba(22, 22, 22, 0.98);
    padding: 24px;
    transition: .2s ease-in-out;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    align-items: center;
    visibility: hidden;
    opacity: 0;
    z-index: 2;
}
.hamburger--open {
    visibility: visible;
    opacity: 1;
}

.hamburger-mobile--menu {
    padding-bottom: 80px;
}

.hamburger-mobile--menu a {
    color: var(--White);
    text-align: center;
    font-size: 24px;
    font-weight: 700;
    line-height: 100%;
    letter-spacing: .94px;
    text-transform: uppercase;
    padding: 18px 20px;
    justify-content: center;
    display: flex;
    align-self: stretch;
    border-bottom: 2px solid rgba(241, 241, 241, .19);
}

.hamburger-mobile--menu li {
    list-style: none;
}

</style>