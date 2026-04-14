import { Filmes } from './filmes';
import {describe,it, expect} from '@jest/globals';

describe('Filmes', () => {
  it('should be defined', () => {
    expect(Filmes).toBeDefined();
  });
});
