import { Location, LocationQuery } from './Location';
import { BaseController } from '../BaseController';

export class LocationController extends BaseController {
  endpoint: string = '/api/v1/locations';

  async getLocations() {
    const response = await this.request.get(this.endpoint, {
      failOnStatusCode: true,
    });

    return response;
  }

  async getLocationsByOrigin(lat: number, lon: number) {
    const response = await this.request.get(this.endpoint, {
      params: { origin: `${lat},${lon}` } satisfies LocationQuery,
      failOnStatusCode: true,
    });

    return response;
  }

  async getLocationsWithLimit(size: number) {
    const response = await this.request.get(this.endpoint, {
      params: { size } satisfies LocationQuery,
      failOnStatusCode: true,
    });

    return response;
  }

  async getLocationsWithinRadius(lat: number, lon: number, radius: number) {
    const response = await this.request.get(this.endpoint, {
      params: { origin: `${lat},${lon}`, radius } satisfies LocationQuery,
      failOnStatusCode: true,
    });

    return response;
  }
}
