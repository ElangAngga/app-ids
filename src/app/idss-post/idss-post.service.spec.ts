import { TestBed } from '@angular/core/testing';

import { IdssPostService } from './idss-post.service';

describe('IdssPostService', () => {
  let service: IdssPostService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(IdssPostService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
