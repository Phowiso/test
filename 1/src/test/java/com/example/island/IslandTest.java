
package com.example.island;

import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class IslandTest {

    @Test
    void createValidIsland() {
        Island island = new Island(5, 5);
        assertEquals(0, island.countLandCells());
    }

    @Test
    void invalidSizeThrowsException() {
        assertThrows(IllegalArgumentException.class, () -> new Island(0, 5));
    }

    @Test
    void addLandIncreasesCount() {
        Island island = new Island(3, 3);
        island.addLand(1, 1);
        assertEquals(1, island.countLandCells());
    }

    @Test
    void addMultipleLandCells() {
        Island island = new Island(3, 3);
        island.addLand(0, 0);
        island.addLand(2, 2);
        assertEquals(2, island.countLandCells());
    }

    @Test
    void isLandReturnsTrue() {
        Island island = new Island(3, 3);
        island.addLand(1, 1);
        assertTrue(island.isLand(1, 1));
    }

    @Test
    void isLandReturnsFalse() {
        Island island = new Island(3, 3);
        assertFalse(island.isLand(0, 0));
    }

    @Test
    void addLandOutOfBoundsThrows() {
        Island island = new Island(3, 3);
        assertThrows(IndexOutOfBoundsException.class, () -> island.addLand(3, 3));
    }

    @Test
    void isLandOutOfBoundsThrows() {
        Island island = new Island(3, 3);
        assertThrows(IndexOutOfBoundsException.class, () -> island.isLand(-1, 0));
    }

    @Test
    void boundaryTestTopLeft() {
        Island island = new Island(2, 2);
        island.addLand(0, 0);
        assertTrue(island.isLand(0, 0));
    }

    @Test
    void boundaryTestBottomRight() {
        Island island = new Island(2, 2);
        island.addLand(1, 1);
        assertTrue(island.isLand(1, 1));
    }
}
