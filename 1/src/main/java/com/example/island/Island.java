
package com.example.island;

public class Island {
    private final int width;
    private final int height;
    private final boolean[][] land;

    public Island(int width, int height) {
        if (width <= 0 || height <= 0) {
            throw new IllegalArgumentException("Invalid island size");
        }
        this.width = width;
        this.height = height;
        this.land = new boolean[height][width];
    }

    public void addLand(int x, int y) {
        checkBounds(x, y);
        land[y][x] = true;
    }

    public boolean isLand(int x, int y) {
        checkBounds(x, y);
        return land[y][x];
    }

    public int countLandCells() {
        int count = 0;
        for (boolean[] row : land) {
            for (boolean cell : row) {
                if (cell) count++;
            }
        }
        return count;
    }

    private void checkBounds(int x, int y) {
        if (x < 0 || x >= width || y < 0 || y >= height) {
            throw new IndexOutOfBoundsException("Coordinates out of bounds");
        }
    }
}
